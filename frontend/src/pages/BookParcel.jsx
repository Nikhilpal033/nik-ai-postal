import { useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { useAuth } from "../context/AuthContext";
import { bookParcel } from "../services/parcelService";

function BookParcel() {
  const { token } = useAuth();

  const [form, setForm] = useState({
    articleType: "Speed Post",
    senderName: "",
    senderMobile: "",
    receiverName: "",
    receiverMobile: "",
    sourcePIN: "",
    destinationPIN: "",
    weightGrams: "",
    amount: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
  const { name, value, type } = e.target;

  setForm({
    ...form,
    [name]:
      type === "number"
        ? Number(value)
        : value,
  });
};
console.log("✅ Submit clicked");
console.log("Form:", form);
console.log("Token:", token);

  const handleSubmit = async (e) => {
  e.preventDefault();

  alert("Submit clicked");

  setLoading(true);

    setMessage("");
    setError("");

    try {
      const response = await bookParcel(form, token);

      setMessage(
        `✅ Parcel booked successfully! Tracking Number: ${response.trackingNumber}`
      );

      setForm({
        articleType: "Speed Post",
        senderName: "",
        senderMobile: "",
        receiverName: "",
        receiverMobile: "",
        sourcePIN: "",
        destinationPIN: "",
        weightGrams: "",
        amount: "",
      });
    } catch (err) {
  console.log("Full error:", err);
  console.log("Response:", err.response);
  console.log("Response data:", err.response?.data);

  setError(err.response?.data?.message || err.message);
}
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-8">

        <h1 className="text-3xl font-bold text-blue-700 mb-8">
          📦 Book New Parcel
        </h1>

        <form onSubmit={handleSubmit}>

          {/* Article Type */}

          <div className="mb-8">
            <label className="block font-semibold mb-2">
              Article Type
            </label>

            <select
              name="articleType"
              value={form.articleType}
              onChange={handleChange}
              className="w-full border rounded-lg p-3"
            >
              <option>Speed Post</option>
              <option>Registered Post</option>
              <option>Parcel</option>
              <option>Express Parcel</option>
            </select>
          </div>

          {/* Sender */}

          <h2 className="text-xl font-semibold text-gray-700 mb-4 border-b pb-2">
            Sender Details
          </h2>

          <div className="grid md:grid-cols-2 gap-4 mb-8">

            <input
              name="senderName"
              placeholder="Sender Name"
              value={form.senderName}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              name="senderMobile"
              placeholder="Sender Mobile"
              value={form.senderMobile}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

          </div>

          {/* Receiver */}

          <h2 className="text-xl font-semibold text-gray-700 mb-4 border-b pb-2">
            Receiver Details
          </h2>

          <div className="grid md:grid-cols-2 gap-4 mb-8">

            <input
              name="receiverName"
              placeholder="Receiver Name"
              value={form.receiverName}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              name="receiverMobile"
              placeholder="Receiver Mobile"
              value={form.receiverMobile}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

          </div>

          {/* Parcel */}

          <h2 className="text-xl font-semibold text-gray-700 mb-4 border-b pb-2">
            Parcel Details
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <input
              name="sourcePIN"
              placeholder="Source PIN"
              value={form.sourcePIN}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              name="destinationPIN"
              placeholder="Destination PIN"
              value={form.destinationPIN}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              name="weightGrams"
              type="number"
              placeholder="Weight (grams)"
              value={form.weightGrams}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

            <input
              name="amount"
              type="number"
              placeholder="Amount (₹)"
              value={form.amount}
              onChange={handleChange}
              className="border rounded-lg p-3"
              required
            />

          </div>

          {message && (
            <p className="mt-6 text-green-600 font-semibold">
              {message}
            </p>
          )}

          {error && (
            <p className="mt-6 text-red-600 font-semibold">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-8 w-full bg-blue-700 hover:bg-blue-800 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
          >
            {loading ? "Booking..." : "Book Parcel"}
          </button>

        </form>

      </div>
    </DashboardLayout>
  );
}

export default BookParcel;