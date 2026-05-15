import Cookies from "js-cookie";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const Home = () => {
  const { isDarkMode, toggleTheme } = useContext(ThemeContext);
  const [users, setUsers] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [sortOrder, setSortOrder] = useState("A-Z");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  // This part filters the users based on what you type in the search box
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchInput.toLowerCase()),
  );

  // This part sorts the names A-Z or Z-A
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortOrder === "A-Z") {
      return a.name.localeCompare(b.name);
    } else {
      return b.name.localeCompare(a.name);
    }
  });
  const onClickLogout = () => {
    Cookies.remove("jwt_token"); // Throw away the "ID" card
    navigate("/login"); // Go back to login screen
  };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        backgroundColor: isDarkMode ? "#222" : "#fff",
        color: isDarkMode ? "#fff" : "#000",
        minHeight: "100vh",
      }}
    >
      <h1>User Directory</h1>
      <button
        onClick={onClickLogout}
        style={{ float: "right", cursor: "pointer" }}
      >
        Logout
      </button>
      <button onClick={toggleTheme} style={{ marginRight: "10px" }}>
        {isDarkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
      </button>

      <div style={{ marginBottom: "20px" }}>
        {/* The Search Bar */}
        <input
          type="text"
          placeholder="Search by name..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={{ padding: "10px", marginRight: "10px", width: "250px" }}
        />

        {/* The Sort Dropdown */}
        <select
          onChange={(e) => setSortOrder(e.target.value)}
          style={{ padding: "10px" }}
        >
          <option value="A-Z">Sort A-Z</option>
          <option value="Z-A">Sort Z-A</option>
        </select>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {sortedUsers.map((user) => (
          <div
            key={user.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "8px",
              width: "220px",
              boxShadow: "2px 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{user.name}</h3>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>City:</strong> {user.address.city}
            </p>
            <button
              onClick={() => navigate(`/user/${user.id}`)}
              style={{
                cursor: "pointer",
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                padding: "8px 12px",
                borderRadius: "4px",
              }}
            >
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
