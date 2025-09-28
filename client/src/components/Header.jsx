export default function Header() {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      {/* Navigation links */}
      {/* <nav className="flex gap-6 text-sm text-gray-600">
        <a href="/" className="hover:text-indigo-600">
          Dashboard
        </a>
        <a href="/monitoring" className="hover:text-indigo-600">
          Traffic Monitoring
        </a>
        <a href="/violations" className="hover:text-indigo-600">
          Violations
        </a>
        <a href="/citizens" className="hover:text-indigo-600">
          Citizen Portal
        </a>
        <a href="/settings" className="hover:text-indigo-600">
          Settings
        </a>
      </nav> */}

      {/* Search and profile */}
      {/* <div className="flex items-center gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="px-3 py-1 rounded-md border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        />
        <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center font-bold">
          A
        </div>
      </div> */}
    </header>
  );
}
