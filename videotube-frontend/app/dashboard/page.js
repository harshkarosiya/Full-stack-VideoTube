"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import UpdateProfileSidebar from "./components/UpdateProfileSidebar";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          "http://localhost:8000/api/v1/users/current-user",
          { withCredentials: true }
        );
        setUser(res.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch user data");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, []);

  const handleLogout = async () => {
  try {
    const res = await fetch("http://localhost:8000/api/v1/users/logout", {
      method: "POST",
      credentials: "include",
    });

    if (res.ok) {
      window.location.href = "/login"; // redirect after logout
    }
  } catch (error) {
    console.error("Logout failed", error);
  }
};


  if (loading) return <p className="text-center mt-20 text-lg font-semibold">Loading...</p>;
  if (error) return <p className="text-center mt-20 text-red-600 text-lg font-semibold">{error}</p>;

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 relative">
      {/* Cover + Avatar */}
      <div className="relative">
        <img
          src={user.coverImage || "/default-cover.jpg"}
          alt="Cover"
          className="w-full h-64 object-cover shadow-md"
        />
        <div className="absolute -bottom-12 left-8 flex items-center space-x-4">
          <img
            src={user.avatar || "/default-avatar.png"}
            alt="Avatar"
            className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
          />
          <div>
            <h2 className="text-2xl font-bold text-gray-800">{user.fullName}</h2>
            <p className="text-gray-600">@{user.username}</p>
          </div>
        </div>
        <button
          className="absolute top-4 right-8 bg-blue-600 text-white px-5 py-2 rounded-full shadow-lg hover:bg-blue-700 hover:scale-105 transition-all duration-300 z-50"
          onClick={() => setSidebarOpen(true)}
        >
          Edit Profile
        </button>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto mt-16 px-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-gray-200">
            <h3 className="font-semibold mb-2 text-gray-800">Stats</h3>
            <p className="text-gray-700">Subscribers: {user.subscribersCount || 0}</p>
            <p className="text-gray-700">Channels Subscribed: {user.channelsSubscribedToCount || 0}</p>
          </div>
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-gray-200">
            <h3 className="font-semibold mb-2 text-gray-800">Contact Info</h3>
            <p className="text-gray-700">Email: {user.email}</p>
          </div>
        </div>

        {/* Right column */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-xl shadow-lg border border-gray-200">
            <h3 className="font-semibold mb-2 text-gray-800">Watch History</h3>
            <p className="text-gray-700">Coming soon...</p>
          </div>
        </div>
      </div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full z-40 transform bg-gradient-to-b from-white to-blue-50 shadow-2xl transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="w-80 h-full overflow-y-auto relative">
          <button
            className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
          <UpdateProfileSidebar user={user} onUpdate={setUser} />
        </div>
      </div>

      {/* Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black opacity-50 z-30"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}
      
  <div className="relative">
    {/* All your dashboard content */}

    <button
      onClick={handleLogout}
      className="fixed bottom-6 right-6 bg-gradient-to-r from-red-500 via-orange-500 to-red-600 
                 hover:from-red-600 hover:via-orange-600 hover:to-red-700 
                 px-4 py-2 rounded-lg font-semibold shadow-lg transform hover:scale-105 transition-all"
    >
      Logout
    </button>
  </div>


    </div>
  );
}
