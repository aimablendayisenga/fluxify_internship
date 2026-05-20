import { useState } from "react";
import PreviewCard from "./PreviewCard";

function LivePreview() {
  const [profile, setProfile] = useState({
    name: "",
    title: "",
    bio: "",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">

      <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md">
        <h2 className="text-2xl font-bold mb-5 dark:text-white">
          Live Profile Form
        </h2>

        <div className="space-y-4">

          <input
            type="text"
            name="name"
            placeholder="Enter name"
            value={profile.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
          />

          <input
            type="text"
            name="title"
            placeholder="Enter job title"
            value={profile.title}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
          />

          <textarea
            name="bio"
            placeholder="Enter bio"
            value={profile.bio}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            rows="5"
          ></textarea>

        </div>
      </div>

      <PreviewCard
        name={profile.name}
        title={profile.title}
        bio={profile.bio}
      />
    </div>
  );
}

export default LivePreview;