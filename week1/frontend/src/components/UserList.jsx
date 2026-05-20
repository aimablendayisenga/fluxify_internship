function UserList({ users }) {
  if (users.length === 0) {
    return <h2>No items found</h2>;
  }

  return (
    <div className="list-container">
      {users.map((user) => (
        <div className="list-card" key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.role}</p>
        </div>
      ))}
    </div>
  );
}

export default UserList;