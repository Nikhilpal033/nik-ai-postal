import StatCard from "./StatCard";

function StatsGrid({ stats }) {
  const cards = [
    {
      icon: "📦",
      title: "Total Parcels",
      value: stats.totalParcels,
    },
    {
      icon: "📬",
      title: "Booked",
      value: stats.booked,
    },
    {
      icon: "📮",
      title: "Accepted",
      value: stats.accepted,
    },
    {
      icon: "🚚",
      title: "In Transit",
      value: stats.inTransit,
    },
    {
      icon: "🚛",
      title: "Out For Delivery",
      value: stats.outForDelivery,
    },
    {
      icon: "✅",
      title: "Delivered",
      value: stats.delivered,
    },
    {
      icon: "❌",
      title: "Cancelled",
      value: stats.cancelled,
    },
    {
      icon: "💰",
      title: "Revenue",
      value: `₹${stats.revenue}`,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
      {cards.map((card) => (
        <StatCard
          key={card.title}
          icon={card.icon}
          title={card.title}
          value={card.value}
        />
      ))}
    </div>
  );
}

export default StatsGrid;