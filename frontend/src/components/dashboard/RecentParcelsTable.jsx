import StatusBadge from "./StatusBadge";
function RecentParcelsTable({ parcels }) {

  return (
    <div className="bg-white rounded-xl shadow mt-8 p-6">

      <h2 className="text-2xl font-semibold mb-6">
        Recent Parcel Activity
      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b">

            <th>Tracking</th>
            <th>Receiver</th>
            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {parcels.map((parcel) => (

            <tr key={parcel.trackingNumber}>

              <td>{parcel.trackingNumber}</td>

              <td>{parcel.receiverName}</td>

             <td>
  <StatusBadge status={parcel.status} />
</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );

}
export default RecentParcelsTable;