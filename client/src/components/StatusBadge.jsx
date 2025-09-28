export default function StatusBadge({ status }) {
  const colors = {
    Pending: "bg-orange-100 text-orange-600",
    Resolved: "bg-green-100 text-green-600",
    "Under Review": "bg-blue-100 text-blue-600",
  };

  return (
    <span
      className={`px-2 py-1 rounded-full text-xs font-medium ${colors[status]}`}
    >
      {status}
    </span>
  );
}
