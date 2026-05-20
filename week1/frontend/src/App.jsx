import { useState } from "react";

import SearchBar from "./components/SearchBar";
import MemberList from "./components/MemberList";
import AddMemberForm from "./components/AddMemberForm";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const [members, setMembers] = useState([
    {
      id: 1,
      name: "Alice Johnson",
      role: "UI/UX Designer",
      bio: "Passionate about user experiences.",
      image: "https://i.pravatar.cc/150?img=11",
    },
    {
      id: 2,
      name: "Bob Smith",
      role: "Frontend Developer",
      bio: "Loves React and Tailwind CSS.",
      image: "https://i.pravatar.cc/150?img=12",
    },
    {
      id: 3,
      name: "Chris Evans",
      role: "Backend Developer",
      bio: "Node.js and MySQL expert.",
      image: "https://i.pravatar.cc/150?img=13",
    },
    {
      id: 4,
      name: "Diana Prince",
      role: "Project Manager",
      bio: "Keeps the team productive.",
      image: "https://i.pravatar.cc/150?img=14",
    },
    {
      id: 5,
      name: "Eric Brown",
      role: "QA Engineer",
      bio: "Ensures software quality.",
      image: "https://i.pravatar.cc/150?img=15",
    },
    {
      id: 6,
      name: "Fiona White",
      role: "DevOps Engineer",
      bio: "Automates deployment pipelines.",
      image: "https://i.pravatar.cc/150?img=16",
    },
  ]);

  const addMember = (newMember) => {
    setMembers([
      ...members,
      {
        ...newMember,
        id: members.length + 1,
      },
    ]);
  };

  const filteredMembers = members.filter((member) =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-6">

      <div className="max-w-7xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-10 dark:text-white">
          Team Directory App
        </h1>

        <AddMemberForm addMember={addMember} />

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <MemberList members={filteredMembers} />

      </div>
    </div>
  );
}

export default App;