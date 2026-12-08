import { logger } from "@utils/logger";
import { useAuthStore } from "@app/store/authStore";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

// INFO: Handles 401 token refresh lifecycle, queueing, and retry coordination.

class TokenManager {
  constructor(baseURL = BASE_URL) {
    this.baseURL = baseURL;
    this.isRefreshing = false;
    this.failedQueue = [];
  }

  enqueue(retryCallback, reject) {
    return new Promise((resolve, rejectPromise) => {
      this.failedQueue.push({
        resolve: () => resolve(retryCallback()),
        reject: reject || rejectPromise,
      });
    });
  }

  processQueue(error, token = null) {
    this.failedQueue.forEach((promise) => {
      if (error) {
        promise.reject(error);
      } else {
        promise.resolve(token);
      }
    });
    this.failedQueue = [];
  }

  async refresh(retryRequest) {
    const { logout, updateToken } = useAuthStore.getState();

    // INFO: If already refreshing, wait in line
    if (this.isRefreshing) {
      return this.enqueue(retryRequest);
    }

    this.isRefreshing = true;

    try {
      logger.info("Attempting to refresh session...");
      const resp = await fetch(`${this.baseURL}/auth/refresh`, {
        method: "POST",
        credentials: "include",
      });

      const responseBody = await resp.json().catch(() => null);
      const newAccessToken = responseBody?.data?.accessToken;

      if (resp.ok && newAccessToken) {
        logger.info("Session refreshed successfully");
        updateToken(newAccessToken);

        this.isRefreshing = false;
        this.processQueue(null, newAccessToken);

        return retryRequest();
      }

      throw new Error(responseBody?.message || "Refresh failed");
    } catch (err) {
      logger.error("Session refresh failed", err);
      this.isRefreshing = false;
      this.processQueue(err);
      logout();

      if (window.location.pathname !== "/auth/login") {
        const currentUrl = encodeURIComponent(
          window.location.pathname + window.location.search,
        );
        window.location.href = `/auth/login?expired=true&redirectTo=${currentUrl}`;
      }
      throw err;
    }
  }
}

export default TokenManager;
