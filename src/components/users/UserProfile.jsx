import React, { useState, useEffect, useRef } from 'react';
import { User, Mail, Calendar, FileText, Lock, Plus } from 'lucide-react';
import { userService } from '../../services/userService';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { formatDate } from '../../utils/formatters';
import { Navbar } from '../common/Navbar';
import { useNavigate } from 'react-router-dom';

export const UserProfile = () => {
  const [userDetails, setUserDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profileImage, setProfileImage] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);
  const navigate = useNavigate()

  useEffect(() => {
    fetchUserDetails();
  }, []);

  const fetchUserDetails = async () => {
    try {
      const data = await userService.getUserDetails();
      setUserDetails(data);
    } catch (error) {
      console.error('Failed to fetch user details:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleImageUpload =async (event) => {
    console.log("Test profileImage",userDetails.profileImage);
    console.log("Test User",userDetails);

    try {
      const file = event.target.files[0];
      if (file) {
        // setBackendImage(file)
        const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);

      const formData = new FormData();
      formData.append("profileImage", file);
     const res = await userService.uploadProfileImage(formData);
     console.log("Handle Image  res : ",res);
     
    }
    } catch (error) {
      console.log("handle Image Upload Error",error);
      
    }
   
  };

  const handleDragOver = (e) => {
  e.preventDefault();
  setIsDragging(true);
};

const handleDragLeave = () => {
  setIsDragging(false);
};

const handleDrop = (e) => {
  e.preventDefault();
  setIsDragging(false);

  const file = e.dataTransfer.files[0];

  if (file && file.type.startsWith("image/")) {
    const imageUrl = URL.createObjectURL(file);
    setProfileImage(imageUrl);

    // Optional: upload to backend
  }
};


  const handleChangePassword = () => {
    navigate("/change-password");
  };

  const handleSetPassword = ()=>{
    navigate("/set-password")
  }

  if (loading) return <LoadingSpinner />;

  if (!userDetails) {
    return (
      <div className="text-center py-10 text-red-500 font-medium">
        Failed to load profile
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <main className="pt-20 px-4 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen">
        <div className="max-w-2xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl border border-gray-100">

            {/* Header */}
            <div className="relative bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-500 px-8 py-10">
              <div className="flex items-center gap-5">

                {/* Avatar Section */}
<div
  className={`relative group`}
>
  <div
    className={`w-20 h-20 rounded-full 
    flex items-center justify-center 
    overflow-hidden border-4 shadow-lg transition
    ${
      isDragging
        ? "border-yellow-400 bg-yellow-100"
        : "border-white/30 bg-white/20 backdrop-blur"
    }`}
    
    onDragOver={handleDragOver}
    onDragLeave={handleDragLeave}
    onDrop={handleDrop}
  >
    {userDetails.profileImage ? (
      <img
        src={userDetails.profileImage}
        alt="Profile"
        className="w-full h-full object-cover"
      />
    ) : (
      <span className="text-3xl font-bold text-white">
        {userDetails.name?.charAt(0).toUpperCase()}
      </span>
    )}
  </div>

  {/* Plus Button */}
  <button
    onClick={() => fileInputRef.current.click()}
    className="absolute bottom-0 right-0 bg-white p-2 rounded-full shadow-md hover:bg-blue-50 transition"
  >
    <Plus className="w-4 h-4 text-blue-600" />
  </button>

  <input
    type="file"
    ref={fileInputRef}
    onChange={handleImageUpload}
    accept="image/*"
    className="hidden"
  />
</div>


                <div>
                  <h2 className="text-2xl font-semibold text-white">
                    {userDetails.name}
                  </h2>
                  <p className="text-blue-100 text-sm">
                    {userDetails.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="px-8 py-6 space-y-6">
              <ProfileItem icon={User} label="Name" value={userDetails.name} />
              <ProfileItem icon={Mail} label="Email" value={userDetails.email} />
              <ProfileItem
                icon={Calendar}
                label="Member Since"
                value={formatDate(userDetails.created_at)}
              />
              <ProfileItem
                icon={FileText}
                label="Total Complaints"
                value={userDetails.complaints_count}
              />

              {/* Footer */}
              <div className="mt-8 pt-6 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-gray-400">
                    Onboarding Stage
                  </p>
                  <p className="text-lg font-semibold text-gray-800">
                    Stage {userDetails.onboarding_stage}
                  </p>
                </div>

                <span
                  className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide ${
                    userDetails.onboarding_complete
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {userDetails.onboarding_complete ? 'Complete' : 'In Progress'}
                </span>
              </div>

              {/* Change Password Button */}
              <div className="pt-4 flex justify-between gap-2">
                <button
                  onClick={handleChangePassword}
                  className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition shadow-md"
                >
                  <Lock className="w-5 h-5" />
                  Change Password
                </button>
                {userDetails.provider == "oauth" ? <button
                  onClick={handleSetPassword}
                  className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition shadow-md"
                >
                  <Lock className="w-5 h-5" />
                  Set Password
                </button> : " "}
                
              </div>
            </div>

          </div>
        </div>
      </main>
    </>
  );
};

/* Reusable item component */
const ProfileItem = ({ icon: Icon, label, value }) => (
  <div className="flex items-center gap-4">
    <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center shadow-sm">
      <Icon className="w-5 h-5 text-blue-600" />
    </div>
    <div className="flex flex-col">
      <span className="text-xs uppercase tracking-wide text-gray-400">
        {label}
      </span>
      <span className="text-base font-medium text-gray-800">
        {value}
      </span>
    </div>
  </div>
);
