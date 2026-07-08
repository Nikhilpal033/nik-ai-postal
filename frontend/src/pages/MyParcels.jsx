import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { getMyParcels } from "../services/parcelService";

function MyParcels() {
  const { token } = useAuth();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchParcels();
  }, []);

const fetchParcels = async () => {
  try {
    const response = await getMyParcels(token);

console.log(response.data);
setParcels(response.data);
    setParcels(response.data);
  } catch (err) {
    console.error(err);
  } finally {
    setLoading(false);
  }
};

  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">
        My Parcels
      </h1>

      {loading ? (
        <p>Loading...</p>
      ) : parcels.length === 0 ? (
        <p>No parcels found.</p>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full border border-gray-300">

            <thead className="bg-blue-600 text-white">

              <tr>
                <th className="p-3">Tracking</th>
                <th className="p-3">Receiver</th>
                <th className="p-3">Status</th>
                <th className="p-3">Amount</th>
              </tr>

            </thead>

            <tbody>

              {parcels.map((parcel) => (

                <tr
                  key={parcel.id}
                  className="border-t"
                >
                 <td className="p-3">
  {parcel.trackingNumber}
</td>

<td className="p-3">
  {parcel.receiverName}
</td>

<td className="p-3">
  {parcel.status}
</td>

<td className="p-3">
  ₹{parcel.amount}

                  </td>
                </tr>

              ))}

            </tbody>

          </table>

        </div>
      )}
    </DashboardLayout>
  );
}

export default MyParcels;