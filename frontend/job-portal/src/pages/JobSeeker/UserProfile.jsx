import React, { useEffect, useState } from "react";
import axios from "axios";
import { AuthContext } from "../../context/Autocontext";
import axiosInstance from "../../utils/axiosInstance";

const UserProfile = () => {
   const {isAuthenticated,user} = React.useContext(AuthContext);
  const [user1, setUser1] = useState(null);
  const [loading, setLoading] = useState(true);

  const USER_ID = user?._id;

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axiosInstance.get(
          `http://localhost:8080/api/users/${USER_ID}`
        );
        setUser1(res.data);
      } catch (error) {
        console.error("Failed to fetch user", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-500 text-lg">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
        {/* Avatar */}
        <div className="flex flex-col items-center">
          <img
            src={user1.avatar}
            alt="avatar"
            className="w-28 h-28 rounded-full object-cover border-4 border-blue-500"
          />

          <h2 className="mt-4 text-2xl font-semibold text-gray-800">
            {user1.name}
          </h2>

          <span className="mt-1 px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-600">
            {user1.role}
          </span>
        </div>

        {/* Details */}
        <div className="mt-6 space-y-3">
          <div className="flex justify-between text-gray-600">
            <span>Email</span>
            <span className="font-medium text-gray-800">
              {user1.email}
            </span>
          </div>

          <div className="flex justify-between text-gray-600">
            <span>Joined</span>
            <span className="font-medium text-gray-800">
              {new Date(user1.createdAt).toLocaleDateString()}
            </span>
          </div>

          <div className="flex justify-between text-gray-600">
            <span>Last Updated</span>
            <span className="font-medium text-gray-800">
              {new Date(user1.updatedAt).toLocaleDateString()}
            </span>
          </div>
        </div>

        {/* Action */}
        <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl transition">
          Edit Profile
        </button>
      </div>
    </div>
  );
};

export default UserProfile;
