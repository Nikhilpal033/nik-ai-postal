import api from "../api/axios";

/*
|--------------------------------------------------------------------------
| Book Parcel
|--------------------------------------------------------------------------
*/

export const bookParcel = async (parcelData, token) => {
  const response = await api.post("/parcels", parcelData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

/*
|--------------------------------------------------------------------------
| Get My Parcels
|--------------------------------------------------------------------------
*/

export const getMyParcels = async (token) => {
  const response = await api.get("/parcels", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

/*
|--------------------------------------------------------------------------
| Track Parcel
|--------------------------------------------------------------------------
*/

export const trackParcel = async (trackingNumber, token) => {
  const response = await api.get(`/parcels/${trackingNumber}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};

/*
|--------------------------------------------------------------------------
| Update Parcel Status
|--------------------------------------------------------------------------
*/

export const updateParcelStatus = async (
  trackingNumber,
  status,
  token
) => {
  const response = await api.patch(
    `/parcels/${trackingNumber}/status`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};