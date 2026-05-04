"use client";
import { useState } from "react";
import { useSession } from "next-auth/react";

export default function UpdateProfile() {
  const { data: session, update } = useSession();
  const [name, setName] = useState("");
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await update({ 
      name: name || session?.user?.name, 
      image: preview || session?.user?.image 
    });
    alert("Profile Updated!");
  };

  return (
    <div className="max-w-md mx-auto py-20 px-5">
      <h2 className="text-3xl font-black mb-8 text-center">Update Profile</h2>
      <form onSubmit={handleUpdate} className="space-y-4 bg-white p-8 rounded-3xl shadow-lg border">
        <div className="form-control">
          <label className="label font-bold">New Name</label>
          <input type="text" className="input input-bordered w-full" onChange={(e) => setName(e.target.value)} placeholder={session?.user?.name} />
        </div>
        <div className="form-control">
          <label className="label font-bold">Upload New Picture</label>
          <input type="file" accept="image/*" onChange={handleImageChange} className="file-input file-input-bordered w-full" />
        </div>
        {preview && (
          <div className="flex justify-center py-2">
            <img src={preview} className="w-24 h-24 rounded-full object-cover ring ring-orange-500" alt="new profile" />
          </div>
        )}
        <button className="btn btn-primary w-full bg-orange-500 border-none rounded-xl mt-4 font-bold text-white">Save Changes</button>
      </form>
    </div>
  );
}