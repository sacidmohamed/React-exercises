import React from "react";

function UserList({ users }) {
  return (
    <div>
      <h2>Users List</h2>

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

function App() {
  const users = [
    {
      id: 1,
      name: "Ahmed",
      email: "ahmed@gmail.com",
    },
    {
      id: 2,
      name: "Mohamed",
      email: "mohamed@gmail.com",
    },
    {
      id: 3,
      name: "Aisha",
      email: "aisha@gmail.com",
    },
    {
      id: 4,
      name: "Abdullahi",
      email: "abdullahi@gmail.com",
    },
  ];

  return (
    <div>
      <h1>React Users Management</h1>
      <UserList users={users} />
    </div>
  );
}

export default App;