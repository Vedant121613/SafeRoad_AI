import { NavLink } from "react-router-dom";
import saferoad from "../assets/saferoad.png"; // fixed import

const links = [
  { name: "Dashboard", to: "/" },
  { name: "Traffic Monitoring", to: "/monitoring" },
  { name: "Violations", to: "/violations" },
  { name: "Citizen Portal", to: "/citizens" },
  { name: "Settings", to: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
      <div className="h-20 flex items-center justify-center">
        <img
          src={saferoad}
          alt="SafeRoad Logo"
          className="h-12 w-auto object-contain"
        />
      </div>
      <nav className="flex-1 px-4 py-2">
        {links.map(({ name, to }) => (
          <NavLink
            key={name}
            to={to}
            className={({ isActive }) =>
              `block px-3 py-2 rounded-md mb-1 hover:bg-indigo-50 hover:text-indigo-600 ${
                isActive
                  ? "bg-indigo-100 text-indigo-600 font-medium"
                  : "text-gray-700"
              }`
            }
          >
            {name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
