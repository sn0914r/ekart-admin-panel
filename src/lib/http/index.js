import TokenManager from "./TokenManager";
import HttpClient from "./HttpClient";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const tokenManager = new TokenManager(BASE_URL);
const client = new HttpClient(BASE_URL, tokenManager);

// INFO: Callable function signature: httpClient(endpoint, options)
const httpClient = (endpoint, options = {}) =>
  client.request(endpoint, options);

export { HttpClient, TokenManager, client };
export default httpClient;
