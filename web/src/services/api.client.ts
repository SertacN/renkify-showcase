import axios, { type AxiosInstance } from "axios";

// The public site's only API call is the contact form, so the plain instance
// is all it needs — no interceptors, no credentials.
export const apiClient: AxiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "",
});
