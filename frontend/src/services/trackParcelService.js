import api from "../api/axios";

export const trackParcel = async (trackingNumber, token) => {
  const response = await api.get(`/parcels/${trackingNumber}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};