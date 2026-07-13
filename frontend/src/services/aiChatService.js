import api from "../api/axios";

export async function chatWithAI(token, message) {
  const response = await api.post(
    "/ai/chat",
    { message },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
}