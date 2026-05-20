function PreviewCard({ name, title, bio }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md text-center">
      <img
        src="https://i.pravatar.cc/150"
        alt="avatar"
        className="w-24 h-24 rounded-full mx-auto mb-4"
      />

      <h2 className="text-2xl font-bold dark:text-white">
        {name || "Your Name"}
      </h2>

      <p className="text-blue-600 mt-2">
        {title || "Job Title"}
      </p>

      <p className="text-gray-600 dark:text-gray-300 mt-4">
        {bio || "Your bio preview appears here..."}
      </p>
    </div>
  );
}

export default PreviewCard;