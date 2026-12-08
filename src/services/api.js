import axios from "axios";

const apiClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    (import.meta.env.DEV ? "http://localhost:5000/api" : "/api"),
  headers: { "Content-Type": "application/json" },
  withCredentials: true, // send the httpOnly auth cookie
  timeout: 60000, // allows a sleeping free-tier server to wake up
});

apiClient.interceptors.request.use((config) => {
  const sessionId = sessionStorage.getItem("cynbit_planner_session");
  if (sessionId) config.headers["X-Planner-Session"] = sessionId;
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    // A misconfigured host can answer 200 with an HTML page; that is not success
    if (response.data?.success !== true) {
      return Promise.reject(new Error("Unexpected response from the server."));
    }
    return response;
  },
  (error) => {
    const body = error.response?.data;
    const detail = body?.errors?.map((e) => e.message).join(". ");
    error.message = !error.response
      ? "Cannot reach the server. Check your connection and try again."
      : detail || body?.message || "The request failed. Please try again.";
    return Promise.reject(error);
  }
);

const body = (request) => request.then((response) => response.data);
const data = (request) => request.then((response) => response.data.data);

// Resolves to { referenceId, status, submittedAt } only after the record is saved
export const submitProjectBrief = (payload) =>
  data(apiClient.post("/inquiries/smart-planner", payload));

export const loginAdmin = (credentials) => data(apiClient.post("/auth/login", credentials));
export const getCurrentAdmin = () => data(apiClient.get("/auth/me"));
export const logoutAdmin = () => body(apiClient.post("/auth/logout"));
export const getInquiries = (params) => body(apiClient.get("/inquiries", { params }));
export const getInquiryById = (id) => data(apiClient.get(`/inquiries/${id}`));
export const updateInquiryStatus = (id, status) =>
  data(apiClient.patch(`/inquiries/${id}/status`, { status }));
export const deleteInquiry = (id) => body(apiClient.delete(`/inquiries/${id}`));
export const getDashboardStats = () => data(apiClient.get("/dashboard/stats"));
export const getRecentInquiries = () => data(apiClient.get("/dashboard/recent-inquiries"));

export default apiClient;
