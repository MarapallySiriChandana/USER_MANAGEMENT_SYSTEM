import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [users, setUsers] = useState([]);
  const [editId, setEditId] = useState(null);

  const fetchUsers = async () => {
  try {
    const response = await axios.get(
      "http://localhost:3000/users"
    );

    setUsers(response.data);
  } catch (error) {
    console.log(error);
  }
  };
  useEffect(() => {
  fetchUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

    if (editId) {

    await axios.put(
      `http://localhost:3000/users/${editId}`,
      {
        name,
        email,
        age,
      }
    );

    alert("User Updated Successfully");

    } else {

    await axios.post(
      "http://localhost:3000/users",
      {
        name,
        email,
        age,
      }
    );

    alert("User Added Successfully");
  }

  fetchUsers();

  setName("");
  setEmail("");
  setAge("");
  setEditId(null);

} catch (error) {
  console.log(error);
  alert("Error");
}
  };
  const deleteUser = async (id) => {
  try {
    await axios.delete(
      `http://localhost:3000/users/${id}`
    );

    fetchUsers();
  } catch (error) {
    console.log(error);
  }
  }; 

  const editUser = (user) => {
  setName(user.name);
  setEmail(user.email);
  setAge(user.age);
  setEditId(user.id);
  };
  
  return (
    <div className="container">
      <h1>User Management Dashboard</h1>

      <form className="user-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <button type="submit">
           {editId ? "Update User" : "Add User"}
        </button>
      </form>
         <h2>Users List</h2>

         {users.map((user) => (
         <div key={user.id} className="user-card">
         <p><strong>Name:</strong> {user.name}</p>
         <p><strong>Email:</strong> {user.email}</p>
         <p><strong>Age:</strong> {user.age}</p>
         <button onClick={() => editUser(user)}> Edit</button>
         <button onClick={() => deleteUser(user.id)}>Delete</button>
      </div>
))}
    </div>
  );
}

export default App;