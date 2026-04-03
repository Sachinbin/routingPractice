import React from 'react'

const Profile = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Profile</h1>

      <div className="bg-white p-6 rounded-xl shadow flex items-center gap-6">
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="w-20 h-20 rounded-full"
        />

        <div>
          <h2 className="text-xl font-bold">Sachin Bind</h2>
          <p className="text-gray-500">Frontend Developer</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="font-semibold mb-4">User Info</h2>
        <p>Email: sachin@example.com</p>
        <p>Location: India</p>
        <p>Role: Admin</p>
      </div>
    </div>
  );
};

export default Profile;