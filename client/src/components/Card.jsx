export default function Card({ title, value, color }) {
  return (
    <div
      className={`p-6 rounded-xl text-white shadow-lg bg-gradient-to-r ${color}
      hover:scale-105 hover:shadow-2xl transform transition duration-300`}
    >
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-4xl font-bold mt-2">{value}</p>
    </div>
  );
}
