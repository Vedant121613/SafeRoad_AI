import React, { useState } from "react";
import { Search, Car, Calendar, MapPin, IndianRupee } from "lucide-react";

// Mock Card component
const Card = ({ title, value, color }) => (
  <div
    className={`bg-gradient-to-r ${color} rounded-xl p-6 text-white shadow-lg`}
  >
    <h3 className="text-lg font-semibold opacity-90">{title}</h3>
    <p className="text-2xl font-bold mt-2">{value}</p>
  </div>
);

export default function CitizenPortal() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [searchType, setSearchType] = useState("vehicle"); // 'vehicle' or 'citizen'

  const pointsCitizens = [
    { id: 1, name: "Rohit Sharma", points: 1560 },
    { id: 2, name: "Aarav Mehta", points: 1420 },
    { id: 3, name: "Priya Singh", points: 1350 },
    { id: 4, name: "Ananya Gupta", points: 1200 },
    { id: 5, name: "Karan Patel", points: 1180 },
    { id: 6, name: "Ishita Verma", points: 1100 },
    { id: 7, name: "Ravi Kumar", points: 980 },
    { id: 8, name: "Neha Joshi", points: 940 },
    { id: 9, name: "Manoj Desai", points: 910 },
    { id: 10, name: "Simran Kaur", points: 890 },
  ];

  const penaltiesCitizens = [
    { id: 1, name: "Ravi Kumar", penalties: 5 },
    { id: 2, name: "Manoj Desai", penalties: 4 },
    { id: 3, name: "Aarav Mehta", penalties: 3 },
    { id: 4, name: "Neha Joshi", penalties: 3 },
    { id: 5, name: "Karan Patel", penalties: 2 },
    { id: 6, name: "Priya Singh", penalties: 2 },
    { id: 7, name: "Rohit Sharma", penalties: 1 },
    { id: 8, name: "Ananya Gupta", penalties: 1 },
    { id: 9, name: "Ishita Verma", penalties: 1 },
    { id: 10, name: "Simran Kaur", penalties: 0 },
  ];

  // Mock chalan and citizen data
  const chalanDatabase = {
    MH12AB1234: {
      owner: "Rohit Sharma",
      vehicle: "Honda City",
      chalans: [
        {
          id: "CH001",
          date: "2024-03-15",
          violation: "Over Speeding",
          location: "Marine Drive, Mumbai",
          amount: 2000,
          status: "Paid",
        },
        {
          id: "CH002",
          date: "2024-02-28",
          violation: "Signal Jumping",
          location: "Bandra Kurla Complex",
          amount: 1500,
          status: "Pending",
        },
      ],
    },
    MH12CD5678: {
      owner: "Priya Singh",
      vehicle: "Maruti Swift",
      chalans: [
        {
          id: "CH003",
          date: "2024-03-20",
          violation: "Wrong Side Driving",
          location: "Andheri East",
          amount: 3000,
          status: "Paid",
        },
      ],
    },
    MH14EF9012: {
      owner: "Aarav Mehta",
      vehicle: "Hyundai Creta",
      chalans: [
        {
          id: "CH004",
          date: "2024-03-10",
          violation: "Parking Violation",
          location: "Colaba",
          amount: 500,
          status: "Pending",
        },
        {
          id: "CH005",
          date: "2024-01-15",
          violation: "No Helmet",
          location: "Powai",
          amount: 1000,
          status: "Paid",
        },
        {
          id: "CH006",
          date: "2024-01-05",
          violation: "Triple Riding",
          location: "Thane",
          amount: 1200,
          status: "Paid",
        },
      ],
    },
  };

  // Enhanced citizen database with more details
  const citizenDatabase = {
    "rohit sharma": {
      name: "Rohit Sharma",
      id: "CIT001",
      points: 1560,
      penalties: 1,
      rewards: 5,
      vehicles: ["MH12AB1234"],
      address: "Bandra West, Mumbai",
      phone: "+91 98765 43210",
      totalChalans: 2,
      pendingAmount: 1500,
    },
    "priya singh": {
      name: "Priya Singh",
      id: "CIT002",
      points: 1350,
      penalties: 2,
      rewards: 3,
      vehicles: ["MH12CD5678"],
      address: "Andheri East, Mumbai",
      phone: "+91 98765 43211",
      totalChalans: 1,
      pendingAmount: 0,
    },
    "aarav mehta": {
      name: "Aarav Mehta",
      id: "CIT003",
      points: 1420,
      penalties: 3,
      rewards: 2,
      vehicles: ["MH14EF9012"],
      address: "Powai, Mumbai",
      phone: "+91 98765 43212",
      totalChalans: 3,
      pendingAmount: 500,
    },
    "ananya gupta": {
      name: "Ananya Gupta",
      id: "CIT004",
      points: 1200,
      penalties: 1,
      rewards: 4,
      vehicles: [],
      address: "Colaba, Mumbai",
      phone: "+91 98765 43213",
      totalChalans: 0,
      pendingAmount: 0,
    },
    "karan patel": {
      name: "Karan Patel",
      id: "CIT005",
      points: 1180,
      penalties: 2,
      rewards: 3,
      vehicles: [],
      address: "Thane West",
      phone: "+91 98765 43214",
      totalChalans: 0,
      pendingAmount: 0,
    },
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) return;

    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      if (searchType === "vehicle") {
        const result = chalanDatabase[searchQuery.toUpperCase()];
        setSearchResults(result || null);
      } else {
        const result = citizenDatabase[searchQuery.toLowerCase()];
        if (result) {
          // Get chalans for all vehicles owned by the citizen
          const allChalans = result.vehicles.flatMap((vehicleNo) => {
            const vehicleData = chalanDatabase[vehicleNo];
            return vehicleData
              ? vehicleData.chalans.map((chalan) => ({
                  ...chalan,
                  vehicle: vehicleData.vehicle,
                  vehicleNumber: vehicleNo,
                }))
              : [];
          });

          setSearchResults({
            type: "citizen",
            ...result,
            chalans: allChalans,
          });
        } else {
          setSearchResults(null);
        }
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const top3Points = pointsCitizens.slice(0, 3);
  const top3Penalties = penaltiesCitizens.slice(0, 3);

  const blueRanks = ["bg-blue-500", "bg-blue-400", "bg-blue-300"];

  const renderLeaderboard = (list, key, title, showMedal = true) => (
    <div className="mb-10">
      <h3 className="text-2xl font-bold mb-4 text-blue-700">
        {title} – Top 10
      </h3>
      <div className="overflow-hidden rounded-xl shadow">
        <table className="w-full text-left border-collapse">
          <thead className="bg-blue-800 text-white">
            <tr>
              <th className="px-4 py-2">Rank</th>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2 text-right">{key}</th>
            </tr>
          </thead>
          <tbody>
            {list.map((citizen, index) => (
              <tr
                key={citizen.id}
                className={`${index % 2 === 0 ? "bg-blue-50" : "bg-white"} ${
                  index < 3 && showMedal ? "font-bold text-blue-700" : ""
                }`}
              >
                <td className="px-4 py-2">
                  {showMedal
                    ? index === 0
                      ? "🥇"
                      : index === 1
                      ? "🥈"
                      : index === 2
                      ? "🥉"
                      : index + 1
                    : index + 1}
                </td>
                <td className="px-4 py-2">{citizen.name}</td>
                <td className="px-4 py-2 text-right">
                  {citizen[key.toLowerCase()]}{" "}
                  {key === "Points" ? "pts" : "penalties"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderTop3 = (list, key, title, isPoints = true) => (
    <div className="mb-10">
      <h3 className="text-2xl font-bold mb-4 text-blue-700">{title} – Top 3</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        {list.map((citizen, i) => (
          <div
            key={citizen.id}
            className={`p-6 rounded-2xl shadow-lg ${blueRanks[i]} text-white`}
          >
            <div className="text-3xl mb-2">
              {isPoints ? (i === 0 ? "🥇" : i === 1 ? "🥈" : "🥉") : ""}
            </div>
            <h4 className="text-xl font-bold">{citizen.name}</h4>
            <p className="text-lg">
              {citizen[key.toLowerCase()]}{" "}
              {key === "Points" ? "pts" : "penalties"}
            </p>
            <p className="mt-2 font-semibold">Rank {i + 1}</p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex gap-8">
      {/* Left Side - Main Content */}
      <div className="flex-1 space-y-10">
        {/* Header */}
        <h2 className="text-3xl font-extrabold mb-4 text-blue-800">
          Citizen Portal
        </h2>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card
            title="Total Citizens"
            value="10,450"
            color="from-blue-500 to-indigo-500"
          />
          <Card
            title="Active Penalties"
            value="2,340"
            color="from-red-500 to-pink-500"
          />
          <Card
            title="Points Distributed"
            value="1.2M"
            color="from-green-500 to-emerald-500"
          />
          <Card
            title="Rewards Claimed"
            value="8,750"
            color="from-purple-500 to-violet-500"
          />
        </div>

        {/* Points Section */}
        {renderLeaderboard(
          pointsCitizens,
          "Points",
          "Leaderboard – Points",
          true
        )}
        {renderTop3(top3Points, "Points", "🏆 Top 3 Citizens – Points", true)}

        {/* Penalties Section */}
        {renderLeaderboard(
          penaltiesCitizens,
          "Penalties",
          "Leaderboard – Penalties",
          false
        )}
        {renderTop3(
          top3Penalties,
          "Penalties",
          "⚠️ Top 3 Citizens – Penalties",
          false
        )}
      </div>

      {/* Right Side - Enhanced Search System */}
      <div className="w-96">
        <div className="sticky top-6">
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            <h3 className="text-xl font-bold mb-4 text-blue-800 flex items-center gap-2">
              <Search className="h-5 w-5" />
              Smart Search Portal
            </h3>

            {/* Search Type Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1 mb-4">
              <button
                onClick={() => {
                  setSearchType("vehicle");
                  setSearchResults(null);
                  setSearchQuery("");
                }}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                  searchType === "vehicle"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                <Car className="h-4 w-4 inline mr-1" />
                Vehicle
              </button>
              <button
                onClick={() => {
                  setSearchType("citizen");
                  setSearchResults(null);
                  setSearchQuery("");
                }}
                className={`flex-1 py-2 px-3 rounded-md text-sm font-medium transition-colors ${
                  searchType === "citizen"
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                👤 Citizen
              </button>
            </div>

            {/* Search Input */}
            <div className="relative mb-4">
              <input
                type="text"
                placeholder={
                  searchType === "vehicle"
                    ? "Enter vehicle number (e.g., MH12AB1234)"
                    : "Enter citizen name (e.g., Rohit Sharma)"
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={handleSearch}
                disabled={isLoading}
                className="absolute right-2 top-2 p-2 text-blue-600 hover:text-blue-800 disabled:opacity-50"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>

            <button
              onClick={handleSearch}
              disabled={isLoading || !searchQuery.trim()}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading
                ? "Searching..."
                : `Search ${searchType === "vehicle" ? "Vehicle" : "Citizen"}`}
            </button>

            {/* Sample Data */}
            <div className="mt-4 p-3 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">
                {searchType === "vehicle"
                  ? "Try these sample vehicle numbers:"
                  : "Try these sample citizen names:"}
              </p>
              <div className="space-y-1">
                {searchType === "vehicle"
                  ? Object.keys(chalanDatabase).map((vehicleNo) => (
                      <button
                        key={vehicleNo}
                        onClick={() => setSearchQuery(vehicleNo)}
                        className="block text-sm text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        {vehicleNo}
                      </button>
                    ))
                  : Object.values(citizenDatabase)
                      .slice(0, 5)
                      .map((citizen) => (
                        <button
                          key={citizen.id}
                          onClick={() => setSearchQuery(citizen.name)}
                          className="block text-sm text-blue-600 hover:text-blue-800 hover:underline"
                        >
                          {citizen.name}
                        </button>
                      ))}
              </div>
            </div>

            {/* Search Results - Vehicle */}
            {searchResults &&
              searchType === "vehicle" &&
              !searchResults.type && (
                <div className="mt-6 border-t pt-6">
                  <div className="mb-4">
                    <h4 className="font-bold text-green-700 flex items-center gap-2">
                      <Car className="h-4 w-4" />
                      Vehicle Found
                    </h4>
                    <p className="text-gray-700">
                      Owner: {searchResults.owner}
                    </p>
                    <p className="text-gray-600 text-sm">
                      Vehicle: {searchResults.vehicle}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <h5 className="font-semibold text-gray-800">
                      Previous Chalans:
                    </h5>
                    {searchResults.chalans.map((chalan) => (
                      <div
                        key={chalan.id}
                        className="bg-gray-50 p-4 rounded-lg border-l-4 border-l-red-400"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium text-red-700">
                            {chalan.violation}
                          </span>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              chalan.status === "Paid"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {chalan.status}
                          </span>
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p className="flex items-center gap-2">
                            <Calendar className="h-3 w-3" />
                            {new Date(chalan.date).toLocaleDateString("en-IN")}
                          </p>
                          <p className="flex items-center gap-2">
                            <MapPin className="h-3 w-3" />
                            {chalan.location}
                          </p>
                          <p className="flex items-center gap-2">
                            <IndianRupee className="h-3 w-3" />₹{chalan.amount}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm font-medium text-blue-800">
                      Total Chalans: {searchResults.chalans.length}
                    </p>
                    <p className="text-sm text-blue-700">
                      Pending Amount: ₹
                      {searchResults.chalans
                        .filter((c) => c.status === "Pending")
                        .reduce((sum, c) => sum + c.amount, 0)}
                    </p>
                  </div>
                </div>
              )}

            {/* Search Results - Citizen */}
            {searchResults && searchResults.type === "citizen" && (
              <div className="mt-6 border-t pt-6">
                <div className="mb-4">
                  <h4 className="font-bold text-green-700 flex items-center gap-2">
                    👤 Citizen Found
                  </h4>
                  <p className="text-gray-700 font-semibold">
                    {searchResults.name}
                  </p>
                  <p className="text-gray-600 text-sm">
                    ID: {searchResults.id}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {searchResults.address}
                  </p>
                </div>

                {/* Citizen Stats */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-blue-50 p-3 rounded-lg text-center">
                    <p className="text-xl font-bold text-blue-700">
                      {searchResults.points}
                    </p>
                    <p className="text-xs text-blue-600">Points</p>
                  </div>
                  <div className="bg-red-50 p-3 rounded-lg text-center">
                    <p className="text-xl font-bold text-red-700">
                      {searchResults.penalties}
                    </p>
                    <p className="text-xs text-red-600">Penalties</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg text-center">
                    <p className="text-xl font-bold text-green-700">
                      {searchResults.rewards}
                    </p>
                    <p className="text-xs text-green-600">Rewards</p>
                  </div>
                  <div className="bg-purple-50 p-3 rounded-lg text-center">
                    <p className="text-xl font-bold text-purple-700">
                      ₹{searchResults.pendingAmount}
                    </p>
                    <p className="text-xs text-purple-600">Pending</p>
                  </div>
                </div>

                {/* Vehicles */}
                {searchResults.vehicles.length > 0 && (
                  <div className="mb-4">
                    <h5 className="font-semibold text-gray-800 mb-2">
                      Registered Vehicles:
                    </h5>
                    {searchResults.vehicles.map((vehicleNo) => (
                      <div
                        key={vehicleNo}
                        className="bg-gray-100 px-3 py-2 rounded text-sm"
                      >
                        {vehicleNo}
                      </div>
                    ))}
                  </div>
                )}

                {/* Chalans */}
                {searchResults.chalans.length > 0 && (
                  <div className="space-y-3">
                    <h5 className="font-semibold text-gray-800">
                      Traffic Violations:
                    </h5>
                    {searchResults.chalans.map((chalan) => (
                      <div
                        key={chalan.id}
                        className="bg-gray-50 p-4 rounded-lg border-l-4 border-l-red-400"
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-medium text-red-700">
                            {chalan.violation}
                          </span>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${
                              chalan.status === "Paid"
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {chalan.status}
                          </span>
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p className="flex items-center gap-2">
                            <Car className="h-3 w-3" />
                            {chalan.vehicle} ({chalan.vehicleNumber})
                          </p>
                          <p className="flex items-center gap-2">
                            <Calendar className="h-3 w-3" />
                            {new Date(chalan.date).toLocaleDateString("en-IN")}
                          </p>
                          <p className="flex items-center gap-2">
                            <MapPin className="h-3 w-3" />
                            {chalan.location}
                          </p>
                          <p className="flex items-center gap-2">
                            <IndianRupee className="h-3 w-3" />₹{chalan.amount}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {searchResults.chalans.length === 0 && (
                  <div className="text-center py-4">
                    <p className="text-green-600 font-medium">
                      Clean Record! 🎉
                    </p>
                    <p className="text-gray-500 text-sm">
                      No traffic violations found
                    </p>
                  </div>
                )}
              </div>
            )}

            {searchResults === null && searchQuery && !isLoading && (
              <div className="mt-6 border-t pt-6">
                <div className="text-center py-4">
                  <p className="text-red-600 font-medium">No records found</p>
                  <p className="text-gray-500 text-sm mt-1">
                    {searchType === "vehicle" ? "Vehicle" : "Citizen"} "
                    {searchQuery}" not found in database
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
