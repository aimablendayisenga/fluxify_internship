import { useState } from "react";

function AddMemberForm({ addMember }) {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    bio: "",
    image: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.role ||
      !formData.bio ||
      !formData.image
    ) {
      alert("Please fill in all fields");
      return;
    }

    addMember(formData);

    setFormData({
      name: "",
      role: "",
      bio: "",
      image: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md mb-8"
    >

      <h2 className="text-2xl font-bold mb-5 dark:text-white">
        Add Team Member
      </h2>

      <div className="grid gap-4">

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="p-3 border rounded-lg"
        />

        <input
          type="text"
          name="role"
          placeholder="Role"
          value={formData.role}
          onChange={handleChange}
          className="p-3 border rounded-lg"
        />

        <textarea
          name="bio"
          placeholder="Bio"
          rows="4"
          value={formData.bio}
          onChange={handleChange}
          className="p-3 border rounded-lg"
        ></textarea>

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          className="p-3 border rounded-lg"
        />

        <button
          type="submit"
          className="bg-blue-600 text-white py-3 rounded-lg"
        >
          Add Member
        </button>

      </div>
    </form>
  );
}

export default AddMemberForm;