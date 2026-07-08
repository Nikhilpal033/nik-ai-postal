function StatCard({ icon, title, value }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-6">

      <div className="text-4xl">
        {icon}
      </div>

      <h3 className="text-gray-500 mt-4">
        {title}
      </h3>

      <p className="text-3xl font-bold text-blue-700 mt-2">
        {value}
      </p>

    </div>
  );
}

export default StatCard;