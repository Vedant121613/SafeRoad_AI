import { useState, useEffect } from "react";
import { Video, Camera, Activity, BarChart3 } from "lucide-react";

export default function TrafficMonitoring() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Traffic Monitoring
              </h1>
              <p className="text-gray-600">
                YOLO Video Object Detection System
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-full mx-auto px-6 py-8 space-y-6">
        {/* CCTV Monitoring Grid with Traffic Control Panel */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left Side - CCTV Monitoring (2/3 width) */}
          <div className="xl:col-span-2 bg-gray-900 p-6 rounded-2xl shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">
                Live CCTV Monitoring
              </h2>
              <div className="flex space-x-4 text-sm">
                <div className="bg-red-600 px-3 py-1 rounded text-white">
                  ● REC
                </div>
                <div className="text-gray-300">Grid View 2x2</div>
              </div>
            </div>

            {/* 2x2 Grid Layout like Real Monitoring Systems */}
            <div className="grid grid-cols-2 gap-3 aspect-video">
              {/* CCTV 1 - Top Left */}
              <div className="relative bg-black rounded border-2 border-gray-700 overflow-hidden group hover:border-blue-400 transition-all">
                <div className="absolute top-2 left-2 z-10 bg-black bg-opacity-60 px-2 py-1 rounded text-white text-xs font-mono">
                  CAM-01
                </div>
                <div className="absolute top-2 right-2 z-10 flex items-center space-x-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-white text-xs">REC</span>
                </div>
                <div className="absolute bottom-2 left-2 z-10 bg-black bg-opacity-60 px-2 py-1 rounded text-white text-xs">
                  Main Junction
                </div>
                <div className="w-full h-full flex items-center justify-center bg-gray-800 p-2">
                  <div className="text-center">
                    <img
                      src="http://localhost:5000/video1"
                      alt="CCTV 1"
                      className="w-120 h-80 object-cover rounded"
                    />
                    <p className="text-gray-400 text-xs mt-1">CCTV 1</p>
                  </div>
                </div>
              </div>

              {/* CCTV 2 - Top Right */}
              <div className="relative bg-black rounded border-2 border-gray-700 overflow-hidden group hover:border-red-400 transition-all">
                <div className="absolute top-2 left-2 z-10 bg-black bg-opacity-60 px-2 py-1 rounded text-white text-xs font-mono">
                  CAM-02
                </div>
                <div className="absolute top-2 right-2 z-10 flex items-center space-x-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-white text-xs">REC</span>
                </div>
                <div className="absolute bottom-2 left-2 z-10 bg-black bg-opacity-60 px-2 py-1 rounded text-white text-xs">
                  Highway Entry
                </div>
                <div className="w-full h-full flex items-center justify-center bg-gray-800 p-2">
                  <div className="text-center">
                    <img
                      src="http://localhost:5000/video2"
                      alt="CCTV 2"
                      className="w-120 h-80 object-cover rounded"
                    />
                    <p className="text-gray-400 text-xs mt-1">CCTV 1</p>
                  </div>
                </div>
              </div>

              {/* CCTV 3 - Bottom Left */}
              <div className="relative bg-black rounded border-2 border-gray-700 overflow-hidden group hover:border-green-400 transition-all">
                <div className="absolute top-2 left-2 z-10 bg-black bg-opacity-60 px-2 py-1 rounded text-white text-xs font-mono">
                  CAM-03
                </div>
                <div className="absolute top-2 right-2 z-10 flex items-center space-x-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-white text-xs">REC</span>
                </div>
                <div className="absolute bottom-2 left-2 z-10 bg-black bg-opacity-60 px-2 py-1 rounded text-white text-xs">
                  School Zone
                </div>
                <div className="w-full h-full flex items-center justify-center bg-gray-800 p-2">
                  <div className="text-center">
                    <img
                      src="http://localhost:5000/video1"
                      alt="CCTV 3"
                      className="w-120 h-80 object-cover rounded"
                    />
                    <p className="text-gray-400 text-xs mt-1">CCTV 1</p>
                  </div>
                </div>
              </div>

              {/* CCTV 4 - Bottom Right */}
              <div className="relative bg-black rounded border-2 border-gray-700 overflow-hidden group hover:border-purple-400 transition-all">
                <div className="absolute top-2 left-2 z-10 bg-black bg-opacity-60 px-2 py-1 rounded text-white text-xs font-mono">
                  CAM-04
                </div>
                <div className="absolute top-2 right-2 z-10 flex items-center space-x-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-white text-xs">REC</span>
                </div>
                <div className="absolute bottom-2 left-2 z-10 bg-black bg-opacity-60 px-2 py-1 rounded text-white text-xs">
                  City Center
                </div>
                <div className="w-full h-full flex items-center justify-center bg-gray-800 p-2">
                  <div className="text-center">
                    <img
                      src="http://localhost:5000/video4"
                      alt="CCTV 4"
                      className="w-120 h-80 object-cover rounded"
                    />
                    <p className="text-gray-400 text-xs mt-1">CCTV 1</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Control Panel */}
            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center space-x-4 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>All Cameras Online</span>
                </div>
                <div>Resolution: 1080p</div>
                <div>FPS: 30</div>
              </div>
              <div className="flex space-x-2">
                <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm">
                  Fullscreen
                </button>
                <button className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm">
                  Export
                </button>
              </div>
            </div>
          </div>

          {/* Right Side - Traffic Light Control Panel */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-8 h-8 bg-yellow-500 rounded-lg flex items-center justify-center">
                <div className="w-4 h-4 bg-yellow-600 rounded-full"></div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">
                  Traffic Control
                </h3>
                <p className="text-gray-600 text-sm">Real-time Signal Status</p>
              </div>
            </div>

            {/* Road 1 */}
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-green-500">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Road 1 - Main Junction
                    </h4>
                    <p className="text-sm text-gray-600">
                      North-South Direction
                    </p>
                  </div>
                  <div className="text-xs text-gray-500">Active</div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-green-700">
                      GREEN SIGNAL
                    </div>
                    <div className="text-xs text-gray-600">
                      Time remaining: 45 seconds
                    </div>
                    <div className="mt-1 bg-green-200 rounded-full h-3">
                      <div className="bg-green-500 h-3 rounded-full w-3/4 transition-all"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Road 2 */}
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-red-500">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Road 2 - Highway Entry
                    </h4>
                    <p className="text-sm text-gray-600">East-West Direction</p>
                  </div>
                  <div className="text-xs text-gray-500">Waiting</div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-red-700">
                      RED SIGNAL
                    </div>
                    <div className="text-xs text-gray-600">
                      Next green in: 30 seconds
                    </div>
                    <div className="mt-1 bg-red-200 rounded-full h-3">
                      <div className="bg-red-500 h-3 rounded-full w-1/2 transition-all"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Road 3 */}
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-yellow-500">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Road 3 - School Zone
                    </h4>
                    <p className="text-sm text-gray-600">School Street</p>
                  </div>
                  <div className="text-xs text-gray-500">Caution</div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-yellow-700">
                      YELLOW SIGNAL
                    </div>
                    <div className="text-xs text-gray-600">
                      Changing to red: 5 seconds
                    </div>
                    <div className="mt-1 bg-yellow-200 rounded-full h-3">
                      <div className="bg-yellow-500 h-3 rounded-full w-1/4 transition-all"></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Road 4 */}
              <div className="bg-gray-50 rounded-lg p-4 border-l-4 border-red-500">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Road 4 - City Center
                    </h4>
                    <p className="text-sm text-gray-600">Central Plaza</p>
                  </div>
                  <div className="text-xs text-gray-500">Stopped</div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-1">
                    <div className="text-sm font-medium text-red-700">
                      RED SIGNAL
                    </div>
                    <div className="text-xs text-gray-600">
                      Next green in: 75 seconds
                    </div>
                    <div className="mt-1 bg-red-200 rounded-full h-3">
                      <div className="bg-red-500 h-3 rounded-full w-5/6 transition-all"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Control Summary */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <h5 className="font-semibold text-blue-900">System Status</h5>
              </div>
              <div className="text-sm space-y-1 text-blue-800">
                <div>• Auto Mode: Active</div>
                <div>• Cycle Time: 120 seconds</div>
                <div>• Emergency Override: Ready</div>
                <div>• Last Update: {new Date().toLocaleTimeString()}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm py-4">
          © 2025 SafeRoad AI Traffic Monitoring System. All rights reserved.
        </div>
      </div>
    </div>
  );
}
