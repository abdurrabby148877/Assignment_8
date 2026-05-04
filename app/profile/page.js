"use client";
import { useSession } from "next-auth/react";
import { useState, useEffect } from "react";

export default function ProfilePage() {
  const { data: session, status, update } = useSession();
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    if (status === "authenticated" && session?.user) {
      setName(session.user.name || "");
      setImage(session.user.image || "");
    }
  }, [session, status]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 102400) { 
        alert("Image must be under 100KB! Please choose a smaller file.");
        e.target.value = ""; 
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await update({ 
      name: name, 
      image: image 
    });
    alert("Profile Updated!");
  };

  if (status === "loading") return <div className="text-center py-20 font-bold">Loading...</div>;

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 p-6">
      <div className="flex flex-col md:flex-row w-full max-w-4xl bg-white rounded-[32px] shadow-2xl overflow-hidden border border-gray-100">
        
        <div className="w-full md:w-1/3 bg-orange-500 p-10 flex flex-col items-center justify-center text-white text-center">
          <div className="relative w-32 h-32 mb-6">
            <img
              src={image || "/images/default.png"}
              alt="Avatar"
              className="w-full h-full rounded-full object-cover border-4 border-white/50"
            />
          </div>
          <h2 className="text-2xl font-bold break-all">{name}</h2>
          <p className="text-sm opacity-80 break-all">{session?.user?.email}</p>
        </div>

        <div className="w-full md:w-2/3 p-10 md:p-16">
          <h2 className="text-3xl font-black text-gray-800 mb-8">User Profile</h2>
          
          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="form-control">
              <label className="label font-bold text-gray-600">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input input-bordered w-full rounded-xl bg-gray-50 h-14"
              />
            </div>

            <div className="form-control">
              <label className="label font-bold text-gray-600">Profile Picture (Max 100KB)</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={handleImageChange}
                className="file-input file-input-bordered w-full rounded-xl bg-gray-50" 
              />
            </div>

            <button 
              type="submit" 
              className="btn btn-primary w-full bg-orange-500 hover:bg-orange-600 border-none text-white font-bold h-14 rounded-xl shadow-lg transition-all"
            >
              Update Information
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}