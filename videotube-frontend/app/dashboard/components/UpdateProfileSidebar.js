"use client";
import { useState, useEffect } from "react";
import axios from "axios";

export default function UpdateProfileSidebar({ onClose }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [coverImage, setCoverImage] = useState(null);
  const [message, setMessage] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");


  useEffect(() => {
  const fetchUserData = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/v1/users/current-user", {
        withCredentials: true,
      });
      setUsername(res.data.data.username || "");
      setEmail(res.data.data.email || "");
      setFullName(res.data.data.fullName || "");
    } catch (err) {
      console.error("❌ Failed to fetch user data", err);
    }
  };
  fetchUserData();
}, []);


  // Update account details
  const handleUpdateAccount = async () => {
    try {
      const res = await axios.patch(
        "http://localhost:8000/api/v1/users/update-account",
        { username, email, fullName },
        { withCredentials: true }
      );
      setMessage(res.data.message || "✅ Account updated successfully!");
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Failed to update account.");
    }
  };

  // Update avatar
  const handleUpdateAvatar = async () => {
    if (!avatar) return setMessage("⚠ Please select an avatar image.");
    const formData = new FormData();
    formData.append("avatar", avatar);
    try {
      const res = await axios.patch(
        "http://localhost:8000/api/v1/users/avatar",
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setMessage(res.data.message || "✅ Avatar updated successfully!");
    } catch (err) {
      setMessage(err.response?.data?.message || "❌ Failed to update avatar.");
    }
  };

  // Update cover image
const handleUpdateCover = async () => {
    if (!coverImage) return setMessage("⚠ Please select a cover image.");
    const formData = new FormData();
    formData.append("coverImage", coverImage);
    try {
      const res = await axios.patch(
        "http://localhost:8000/api/v1/users/cover-image",
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      setMessage(res.data.message || "✅ Cover image updated successfully!");
    } catch (err) {
      setMessage(
        err.response?.data?.message || "❌ Failed to update cover image."
      );
    }
  };

        // Update password
        const handleUpdatePassword = async () => {
        if (!oldPassword || !newPassword || !confirmPassword) {
        return setMessage("⚠ Please fill all password fields.");
        }
        if (newPassword !== confirmPassword) {
        return setMessage("❌ New password and confirm password do not match.");
        }
        try {
        const res = await axios.post(
            "http://localhost:8000/api/v1/users/change-password",
            { oldPassword, newPassword },
            { withCredentials: true }
        );
        setMessage(res.data.message || "✅ Password updated successfully!");
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
        } catch (err) {
        setMessage(err.response?.data?.message || "❌ Failed to update password.");
        }
        };



  return (
    <div className="bg-gray-900 text-white p-6 w-full h-full overflow-y-auto">
      {/* Close Button */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Update Profile</h2>
        <button
          className="text-red-400 hover:text-red-500 text-lg"
          onClick={onClose}
        >
          ✖
        </button>
      </div>

      {/* Account Update */}
      <div className="mb-6">
        <label className="block mb-1 text-gray-300">Username</label>
        <input
          type="text"
          className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none"
          value={username || ""}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label className="block mb-1 text-gray-300">Full Name</label>
        <input
        type="text"
        className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none"
        value={fullName || ""}
        onChange={(e) => setFullName(e.target.value)}
        />


        <label className="block mt-3 mb-1 text-gray-300">Email</label>
        <input
          type="email"
          className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none"
          value={email || ""}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={handleUpdateAccount}
          className="mt-3 w-full bg-blue-600 hover:bg-blue-700 p-2 rounded font-semibold"
        >
          Update Account
        </button>
      </div>

      {/* Avatar Upload */}
      <div className="mb-6">
        <label className="block mb-1 text-gray-300">Avatar Image</label>
        <input
          type="file"
          className="w-full p-2 bg-gray-800 border border-gray-700 rounded"
          onChange={(e) => setAvatar(e.target.files[0])}
        />

        <button
          onClick={handleUpdateAvatar}
          className="mt-3 w-full bg-green-600 hover:bg-green-700 p-2 rounded font-semibold"
        >
          Update Avatar
        </button>
      </div>

      {/* Cover Image Upload */}
      <div className="mb-6">
        <label className="block mb-1 text-gray-300">Cover Image</label>
        <input
          type="file"
          className="w-full p-2 bg-gray-800 border border-gray-700 rounded"
          onChange={(e) => setCoverImage(e.target.files[0])}
        />

        <button
          onClick={handleUpdateCover}
          className="mt-3 w-full bg-purple-600 hover:bg-purple-700 p-2 rounded font-semibold"
        >
          Update Cover
        </button>

        
      </div>

      {/* Update Password */}
    <div className="mb-6">
    <label className="block mb-1 text-gray-300">Old Password</label>
    <input
        type="password"
        className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none"
        value={oldPassword}
        onChange={(e) => setOldPassword(e.target.value)}
    />

    <label className="block mt-3 mb-1 text-gray-300">New Password</label>
    <input
        type="password"
        className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
    />

    <label className="block mt-3 mb-1 text-gray-300">Confirm Password</label>
    <input
        type="password"
        className="w-full p-2 rounded bg-gray-800 border border-gray-700 focus:border-blue-500 outline-none"
        value={confirmPassword}
        onChange={(e) => setConfirmPassword(e.target.value)}
    />

    <button
        onClick={handleUpdatePassword}
        className="mt-3 w-full bg-red-600 hover:bg-red-700 p-2 rounded font-semibold"
    >
        Update Password
    </button>
    </div>

      
       

      {/* Status Message */}
      {message && (
        <p className="mt-4 p-2 text-sm bg-gray-800 rounded border border-gray-700">
          {message}
        </p>
      )}

      
    
    </div>
  );
}
