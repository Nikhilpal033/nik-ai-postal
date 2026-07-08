import axios from "axios";

const API = "http://localhost:8081/api/v1/ai";

export async function chatWithAI(token, message) {
  const response = await axios.post(
    `${API}/chat`,
    {
      message,
    },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
}