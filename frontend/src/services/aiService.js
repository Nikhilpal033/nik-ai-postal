import api from "../api/axios";

export async function generateAISummary(token) {
  const response = await api.post(
    "/ai/summary",
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
}