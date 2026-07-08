import api from "../api/axios";

export const getMyParcels = async (token) => {
  const response = await api.get("/parcels", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};