import React, { useState, useEffect } from "react";
import {
  AlertTriangle,
  Camera,
  Clock,
  MapPin,
  User,
  Car,
  IndianRupee,
} from "lucide-react";

// Flask MJPEG endpoints for CCTV feeds
const cctv_feeds = {
  cctv1: {
    video: "http://localhost:5000/video1_violation",
    location: "Main Street Junction",
    status: "Active",
  },
  cctv2: {
    video: "http://localhost:5000/video2_violation",
    location: "Highway Toll Plaza",
    status: "Active",
  },
  cctv3: {
    video: "http://localhost:5000/video3_violation",
    location: "City Center Signal",
    status: "Active",
  },
  cctv4: {
    video: "http://localhost:5000/video4_violation",
    location: "Overbridge Monitoring",
    status: "Active",
  },
};

// Mock images for violations
const trafficImages = [
  "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1502489597346-dad15683d4c2?w=400&h=300&fit=crop",
  "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
];

export default function Violations() {
  const data = [
    {
      id: 1,
      vehicle: "MH12AB1234",
      name: "Vedant Kishor Wahile",
      reason: "No Helmet",
      fine: "₹500",
      image: trafficImages[0],
      location: "Main St & Oak Ave",
      timestamp: "2024-07-26 10:30 AM",
      status: "Pending",
    },
    {
      id: 2,
      vehicle: "DL05CD5678",
      name: "Sarvesh Vishnu Warule",
      reason: "Triple Riding",
      fine: "₹1000",
      image: trafficImages[1],
      location: "Elm St & Pine Dr",
      timestamp: "2024-07-26 09:15 AM",
      status: "Pending",
    },
    {
      id: 3,
      vehicle: "KA09EF9101",
      name: "Gaurav Haridas Sonar",
      reason: "Signal Jumping",
      fine: "₹700",
      image: trafficImages[2],
      location: "123 Market St",
      timestamp: "2024-07-25 04:00 PM",
      status: "Pending",
    },
    {
      id: 4,
      vehicle: "GJ01GH2022",
      name: "Priya Patel",
      reason: "No Helmet",
      fine: "₹500",
      image: trafficImages[3],
      location: "5th Ave & Main St",
      timestamp: "2024-07-25 11:00 AM",
      status: "Pending",
    },
  ];

  const [visibleCards, setVisibleCards] = useState([data[0]]);
  const [nextIndex, setNextIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [activeCCTV, setActiveCCTV] = useState("cctv1");
  const [totalViolations] = useState(74);
  const [activeCameras] = useState(4);
  const [todayViolations] = useState(12);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      if (visibleCards.length < data.length) {
        setVisibleCards((prev) => [...prev, data[nextIndex]]);
        setNextIndex((prev) => (prev + 1) % data.length);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [nextIndex, data, isPaused, visibleCards.length]);

  const togglePlayPause = () => setIsPaused(!isPaused);
  const resetFeed = () => {
    setVisibleCards([data[0]]);
    setNextIndex(1);
    setIsPaused(false);
  };
  const switchCCTV = (cctvId) => setActiveCCTV(cctvId);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Traffic Violations
              </h1>
              <p className="text-gray-600">Real-time violation monitoring</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-5 text-white shadow-lg">
            <p className="text-red-100 text-sm font-medium">Total Violations</p>
            <p className="text-3xl font-bold">{totalViolations}</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white shadow-lg">
            <p className="text-blue-100 text-sm font-medium">Active Cameras</p>
            <p className="text-3xl font-bold">{activeCameras}</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-5 text-white shadow-lg">
            <p className="text-orange-100 text-sm font-medium">
              Today's Violations
            </p>
            <p className="text-3xl font-bold">{todayViolations}</p>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left - CCTV Feed */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 lg:col-span-2">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                <Camera className="w-5 h-5 text-red-600" />
                <span>Live Violation Feed</span>
              </h2>
              <div className="flex items-center space-x-2">
                <button
                  onClick={togglePlayPause}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200"
                >
                  {isPaused ? "▶️" : "⏸️"}
                </button>
                <button
                  onClick={resetFeed}
                  className="px-3 py-2 text-sm bg-red-100 text-red-700 rounded-lg hover:bg-red-200"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* CCTV Selection Buttons */}
            <div className="px-4 py-3 border-b border-gray-200">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-gray-700">
                  Camera Selection:
                </span>
                <div className="flex items-center space-x-1">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      cctv_feeds[activeCCTV].status === "Active"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  ></div>
                  <span className="text-xs text-gray-500">
                    {cctv_feeds[activeCCTV].status}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {Object.keys(cctv_feeds).map((cctvId, index) => (
                  <button
                    key={cctvId}
                    onClick={() => switchCCTV(cctvId)}
                    className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      activeCCTV === cctvId
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    } ${
                      cctv_feeds[cctvId].status !== "Active" ? "opacity-60" : ""
                    }`}
                  >
                    CCTV {index + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4">
              {cctv_feeds[activeCCTV].status === "Active" ? (
                <img
                  key={activeCCTV}
                  src={cctv_feeds[activeCCTV].video}
                  alt={`CCTV Feed ${activeCCTV}`}
                  className="w-full h-[500px] object-cover rounded-lg"
                />
              ) : (
                <div className="w-full h-[500px] bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-500 font-medium">
                      Camera Under Maintenance
                    </p>
                    <p className="text-gray-400 text-sm">
                      Please select another camera
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-4 flex items-center justify-between">
                <p className="text-sm text-gray-600 flex items-center space-x-2">
                  <MapPin className="w-4 h-4" />
                  <span>
                    Camera Location: {cctv_feeds[activeCCTV].location}
                  </span>
                </p>
                <div className="flex items-center space-x-2 text-sm text-gray-500">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span>LIVE</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Violations List */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200">
            <div className="p-4 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <span>Recent Violations</span>
              </h2>
              <span className="text-sm text-gray-500">
                {visibleCards.length} of {data.length}
              </span>
            </div>
            <div className="p-4 max-h-[600px] overflow-y-auto space-y-3">
              {visibleCards.map((item) => (
                <div
                  key={item.id}
                  className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:shadow-md"
                >
                  <div className="flex items-start space-x-4">
                    <img
                      src={item.image}
                      alt={item.vehicle}
                      className="w-20 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="flex items-center space-x-2 font-semibold text-gray-900">
                            <Car className="w-4 h-4 text-gray-500" />{" "}
                            {item.vehicle}
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-gray-600 mt-1">
                            <User className="w-3 h-3" /> {item.name}
                          </div>
                        </div>
                        <span className="px-2 py-1 text-xs font-medium rounded-full bg-yellow-100 text-yellow-800">
                          {item.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-500">Violation:</span>
                          <p className="font-medium text-red-600">
                            {item.reason}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-500">Fine:</span>
                          <p className="font-semibold text-gray-900 flex items-center">
                            <IndianRupee className="w-3 h-3 mr-1" />{" "}
                            {item.fine.replace("₹", "")}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200 text-xs text-gray-500">
                        <span className="flex items-center space-x-1">
                          <MapPin className="w-3 h-3" /> {item.location}
                        </span>
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" /> {item.timestamp}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {visibleCards.length === 0 && (
                <p className="text-center py-8 text-gray-500">
                  No violations detected
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm py-6 mt-8">
          © 2025 SafeRoad AI Traffic Monitoring System. All rights reserved.
        </div>
      </div>
    </div>
  );
}
