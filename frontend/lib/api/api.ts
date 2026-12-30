import axios from "axios";

export const backendApi = axios.create({
  baseURL: process.env.API_URL,
});

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 10000,
});
