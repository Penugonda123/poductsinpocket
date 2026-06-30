import axios from "axios";

export const api = axios.create({
  baseURL: "",
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 8000
});

export async function submitLead(payload: {
  name?: string;
  email: string;
  phone?: string;
  message?: string;
  source: "newsletter" | "contact";
}) {
  const response = await api.post("/api/leads", payload);
  return response.data as { ok: boolean; message: string };
}
