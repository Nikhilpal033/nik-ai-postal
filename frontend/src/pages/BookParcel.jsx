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
  const [errors, setErrors] = useState({});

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


const validateForm = () => {
  const newErrors = {};

  if (!/^\d{10}$/.test(form.senderMobile)) {
    newErrors.senderMobile = "Sender mobile must be exactly 10 digits.";
  }

  if (!/^\d{10}$/.test(form.receiverMobile)) {
    newErrors.receiverMobile = "Receiver mobile must be exactly 10 digits.";
  }

  if (!/^\d{6}$/.test(form.sourcePIN)) {
    newErrors.sourcePIN = "Source PIN must be exactly 6 digits.";
  }

  if (!/^\d{6}$/.test(form.destinationPIN)) {
    newErrors.destinationPIN = "Destination PIN must be exactly 6 digits.";
  }

  if (Number(form.weightGrams) <= 0) {
    newErrors.weightGrams = "Weight must be greater than zero.";
  }

  if (Number(form.amount) <= 0) {
    newErrors.amount = "Amount must be greater than zero.";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;

  console.log("Weight:", form.weightGrams);
console.log("Amount:", form.amount);
};

  const handleSubmit = async (e) => {
  e.preventDefault();

  setMessage("");
setErrors({});

if (!validateForm()) {
  return;
}

setLoading(true);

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

    setError(err.response?.data?.message || err.message);

  } finally {
    setLoading(false);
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

            <>
  <input
    name="senderMobile"
    placeholder="Sender Mobile"
    value={form.senderMobile}
    onChange={handleChange}
    className={`border rounded-lg p-3 ${
      errors.senderMobile ? "border-red-500" : ""
    }`}
    required
  />

  {errors.senderMobile && (
    <p className="text-red-500 text-sm mt-1">
      {errors.senderMobile}
    </p>
  )}
</>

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

           <>
  <input
    name="receiverMobile"
    placeholder="Receiver Mobile"
    value={form.receiverMobile}
    onChange={handleChange}
    className={`border rounded-lg p-3 ${
      errors.receiverMobile ? "border-red-500" : ""
    }`}
    required
  />

  {errors.receiverMobile && (
    <p className="text-red-500 text-sm mt-1">
      {errors.receiverMobile}
    </p>
  )}
</>

          </div>

          {/* Parcel */}

          <h2 className="text-xl font-semibold text-gray-700 mb-4 border-b pb-2">
            Parcel Details
          </h2>

          <div className="grid md:grid-cols-2 gap-4">
<>
  <input
    name="sourcePIN"
    placeholder="Source PIN"
    value={form.sourcePIN}
    onChange={handleChange}
    className={`border rounded-lg p-3 ${
      errors.sourcePIN ? "border-red-500" : ""
    }`}
    required
  />

  {errors.sourcePIN && (
    <p className="text-red-500 text-sm mt-1">
      {errors.sourcePIN}
    </p>
  )}
</>

            <>
  <input
    name="destinationPIN"
    placeholder="Destination PIN"
    value={form.destinationPIN}
    onChange={handleChange}
    className={`border rounded-lg p-3 ${
      errors.destinationPIN ? "border-red-500" : ""
    }`}
    required
  />

  {errors.destinationPIN && (
    <p className="text-red-500 text-sm mt-1">
      {errors.destinationPIN}
    </p>
  )}
</>
           <>
  <input
    name="weightGrams"
    type="number"
    placeholder="Weight (grams)"
    value={form.weightGrams}
    onChange={handleChange}
    className={`border rounded-lg p-3 ${
      errors.weightGrams ? "border-red-500" : ""
    }`}
    required
  />

  {errors.weightGrams && (
    <p className="text-red-500 text-sm mt-1">
      {errors.weightGrams}
    </p>
  )}
</>

           <>
  <input
    name="amount"
    type="number"
    placeholder="Amount (₹)"
    value={form.amount}
    onChange={handleChange}
    className={`border rounded-lg p-3 ${
      errors.amount ? "border-red-500" : ""
    }`}
    required
  />

  {errors.amount && (
    <p className="text-red-500 text-sm mt-1">
      {errors.amount}
    </p>
  )}
</>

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