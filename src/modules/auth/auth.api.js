import httpClient from "@lib/http";

export const login = async ({ email, password }) => {
  return await httpClient("/auth/login", {
    method: "POST",
    body: {
      email,
      password,
    },
  });
};

export const logout = async () => {
  return await httpClient("/auth/logout", {
    method: "POST",
  });
};
