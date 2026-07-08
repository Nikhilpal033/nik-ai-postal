import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = [
  "#3B82F6",
  "#6366F1",
  "#FACC15",
  "#F97316",
  "#22C55E",
  "#EF4444",
];

function StatusChart({ stats }) {
  const data = [
    { name: "Booked", value: stats.booked },
    { name: "Accepted", value: stats.accepted },
    { name: "In Transit", value: stats.inTransit },
    { name: "Out For Delivery", value: stats.outForDelivery },
    { name: "Delivered", value: stats.delivered },
    { name: "Cancelled", value: stats.cancelled },
  ];

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">
      <h2 className="text-2xl font-semibold mb-6">
        Parcel Status Distribution
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            outerRadius={120}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default StatusChart;