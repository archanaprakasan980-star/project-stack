import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Profile() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [photo, setPhoto] = useState("");

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedUser"));
    const savedPhoto = localStorage.getItem("profilePhoto");

    if (!loggedUser) {
      navigate("/login");
    } else {
      setUser(loggedUser);
      if (savedPhoto) setPhoto(savedPhoto);
    }
  }, [navigate]);

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      localStorage.setItem("profilePhoto", reader.result);
      setPhoto(reader.result);
    };
    reader.readAsDataURL(file);
  };

  if (!user) return null;

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-br from-pink-200 to-pink-400 p-8 flex justify-center items-center">
        <div className="bg-white shadow-2xl rounded-2xl p-10 w-full max-w-2xl border border-pink-400">

          {/* PROFILE HEADER */}
          <div className="flex flex-col items-center mb-8">
            
            {/* PHOTO */}
            <label className="cursor-pointer relative">
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />

              {photo ? (
                <img
                  src={photo}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover shadow-md border-4 border-pink-300"
                />
              ) : (
                <div className="w-32 h-32 bg-pink-300 rounded-full flex items-center justify-center text-white text-5xl font-bold shadow-md">
                  {user.name[0].toUpperCase()}
                </div>
              )}

              <span className="absolute bottom-1 right-1 bg-pink-600 text-white text-xs px-2 py-1 rounded-full">
                Edit
              </span>
            </label>

            <h1 className="text-3xl font-bold mt-4 text-pink-700">
              {user.name}
            </h1>
            <p className="text-gray-600">{user.email}</p>
          </div>

          {/* DETAILS */}
          <div className="space-y-4 text-lg">
            <Info label="Name" value={user.name} />
            <Info label="Age" value={user.age} />
            <Info label="Place" value={user.place} />
            <Info label="Education" value={user.education} />
            <Info label="Phone" value={user.phone} />
          </div>

          {/* EDIT BUTTON */}
          <div className="mt-10 text-center">
            <button
              onClick={() => navigate("/edit-profile")}
              className="px-6 py-2 bg-pink-700 hover:bg-pink-800 text-white rounded-lg font-semibold"
            >
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

function Info({ label, value }) {
  return (
    <div className="bg-pink-100 p-4 rounded-lg">
      <strong className="text-pink-900">{label}:</strong>
      <span className="ml-2 text-gray-800">{value}</span>
    </div>
  );
}
