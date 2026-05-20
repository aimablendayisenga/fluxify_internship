function DashboardCard({ title, value }) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-md">
      <h2 className="text-gray-500 dark:text-gray-300">
        {title}
      </h2>

      <h1 className="text-3xl font-bold mt-3 dark:text-white">
        {value}
      </h1>
    </div>
  );
}

export default DashboardCard;