import { logger } from "@utils/logger";
import { useAuthStore } from "@app/store/authStore";

// ---------------------------------------------------------------------------
// HttpClient
// Owns HTTP request formatting, execution, error normalization, and routing.
// ---------------------------------------------------------------------------
class HttpClient {
  constructor(baseURL, tokenManager) {
    this.baseURL = baseURL;
    this.tokenManager = tokenManager;
  }

  formatRequestBody(body, isFormData) {
    if (!body || isFormData || typeof body === "string") return body;
    return JSON.stringify(body);
  }

  prepareConfig(accessToken, options = {}) {
    const isFormData = options.body instanceof FormData;

    const headers = {
      ...(!isFormData && { "Content-Type": "application/json" }),
      ...(options.headers || {}),
      ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
    };

    return {
      ...options,
      headers,
      credentials: "include",
      body: this.formatRequestBody(options.body, isFormData),
    };
  }

  async parseJSON(response) {
    return await response.json().catch(() => null);
  }

  isTokenExpired(response, data) {
    return (
      response.status === 401 &&
      (data?.errorCode === "INVALID_TOKEN" ||
        (data?.errorCode === "UNAUTHORIZED_ERROR" &&
          data?.message === "Session expired"))
    );
  }

  isErrorResponse(response, data) {
    return !response.ok || (data && data.success === false);
  }

  normalizeError(response, data) {
    const error = new Error(data?.message || "Something went wrong");
    Object.assign(error, {
      message: data?.message || "Something went wrong",
      code: data?.errorCode || "UNKNOWN_ERROR",
      validationErrors: data?.errors || null,
      status: response.status,
    });
    return error;
  }

  handleAuthRedirects(error) {
    if (error.code === "UNAUTHORIZED_ERROR") {
      useAuthStore.getState().logout();
      if (window.location.pathname !== "/auth/login") {
        const currentUrl = encodeURIComponent(
          window.location.pathname + window.location.search,
        );
        window.location.href = `/auth/login?expired=true&redirectTo=${currentUrl}`;
      }
    }
  }

  async request(endpoint, options = {}) {
    const { accessToken } = useAuthStore.getState();
    const url = `${this.baseURL}${endpoint}`;

    // 1. Prepare Request Configuration
    const config = this.prepareConfig(accessToken, options);

    try {
      // 2. Execute Request
      const response = await fetch(url, config);
      const responseBody = await this.parseJSON(response);

      // 3. Intercept: Token Expired (401)
      if (this.isTokenExpired(response, responseBody)) {
        return this.tokenManager.refresh(() => this.request(endpoint, options));
      }

      // 4. Intercept: Application Errors
      if (this.isErrorResponse(response, responseBody)) {
        const error = this.normalizeError(response, responseBody);
        this.handleAuthRedirects(error);
        throw error;
      }

      logger.info(`[Success] ${endpoint}`, responseBody);
      return responseBody;
    } catch (error) {
      if (error.name === "TypeError") logger.error("Network Error", error);
      throw error;
    }
  }
}

export default HttpClient;
