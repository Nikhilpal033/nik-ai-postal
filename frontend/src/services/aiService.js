import axios from "axios";

const API = "http://localhost:8081/api/v1/ai";

export async function generateAISummary(token) {
  const response = await axios.post(
    `${API}/summary`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
}