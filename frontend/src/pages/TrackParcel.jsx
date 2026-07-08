import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import {
  trackParcel,
  updateParcelStatus,
} from "../services/parcelService";

function TrackParcel() {
  const { token, role } = useAuth();

  const [trackingNumber, setTrackingNumber] = useState("");
  const [parcel, setParcel] = useState(null);
  const [newStatus, setNewStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setParcel(null);

    try {
     const response = await trackParcel(
  trackingNumber,
  token
);

console.log(response.data);

setParcel(response.data);
      setParcel(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Parcel not found"
      );
    } finally {
      setLoading(false);
    }
  };
  const handleUpdateStatus = async () => {
  if (!newStatus) {
    alert("Please select a status.");
    return;
  }

  try {
    await updateParcelStatus(
      parcel.trackingNumber,
      newStatus,
      token
    );

    alert("Status updated successfully!");

    const response = await trackParcel(
      parcel.trackingNumber,
      token
    );

    setParcel(response.data);
    setNewStatus("");

  } catch (err) {
    alert(
      err.response?.data?.message ||
      "Failed to update status."
    );
  }
};

  return (
    <DashboardLayout>

      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          Track Parcel
        </h1>

        <form
          onSubmit={handleSearch}
          className="flex gap-4"
        >

          <input
            type="text"
            placeholder="Enter Tracking Number"

            value={trackingNumber}

            onChange={(e) =>
              setTrackingNumber(e.target.value)
            }

            className="flex-1 border rounded-lg p-3"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white px-6 rounded-lg"
          >
            Search
          </button>

        </form>

        {loading && (
  <p className="mt-6">Searching...</p>
)}

{error && (
  <p className="mt-6 text-red-600">{error}</p>
)}

{parcel && (
  <div className="mt-8 bg-white shadow-lg rounded-xl p-6">

    <h2 className="text-2xl font-bold text-blue-700 mb-4">
      Parcel Details
    </h2>

    <div className="grid grid-cols-2 gap-4">

      <p>
        <strong>Tracking Number:</strong><br />
        {parcel.trackingNumber}
      </p>

      <p>
        <strong>Status:</strong><br />
        {parcel.status}
      </p>

      <p>
        <strong>Sender:</strong><br />
        {parcel.senderName}
      </p>

      <p>
        <strong>Receiver:</strong><br />
        {parcel.receiverName}
      </p>

      <p>
        <strong>Source PIN:</strong><br />
        {parcel.sourcePIN}
      </p>

      <p>
        <strong>Destination PIN:</strong><br />
        {parcel.destinationPIN}
      </p>

      <p>
        <strong>Weight:</strong><br />
        {parcel.weightGrams} g
      </p>

      <p>
        <strong>Amount:</strong><br />
        ₹{parcel.amount}
      </p>

    </div>
       {role === "ADMIN" && (
  <>
    <hr className="my-6" />

    <h3 className="text-xl font-semibold mb-4">
      Update Parcel Status
    </h3>

    <select
      value={newStatus}
      onChange={(e) => setNewStatus(e.target.value)}
      className="w-full border rounded-lg p-3 mb-4"
    >
      <option value="">Select Status</option>
      <option value="BOOKED">BOOKED</option>
      <option value="ACCEPTED">ACCEPTED</option>
      <option value="IN_TRANSIT">IN TRANSIT</option>
      <option value="OUT_FOR_DELIVERY">OUT FOR DELIVERY</option>
      <option value="DELIVERED">DELIVERED</option>
      <option value="CANCELLED">CANCELLED</option>
    </select>

    <button
      onClick={handleUpdateStatus}
      className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
    >
      Update Status
    </button>
  </>
)}
  </div>
)}
      </div>

    </DashboardLayout>
  );
}

export default TrackParcel;