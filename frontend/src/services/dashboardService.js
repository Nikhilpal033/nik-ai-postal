import api from "../api/axios";

export const getDashboardStats = async (token) => {
  const response = await api.get("/dashboard/stats", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
export const getRecentParcels = async (token) => {
  const response = await api.get("/dashboard/recent", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};