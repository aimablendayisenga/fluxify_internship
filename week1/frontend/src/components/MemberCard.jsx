function MemberCard({ member }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 text-center">

      <img
        src={member.image}
        alt={member.name}
        className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
      />

      <h2 className="text-2xl font-bold dark:text-white">
        {member.name}
      </h2>

      <p className="text-blue-600 mt-2">
        {member.role}
      </p>

      <p className="text-gray-600 dark:text-gray-300 mt-4">
        {member.bio}
      </p>
    </div>
  );
}

export default MemberCard;