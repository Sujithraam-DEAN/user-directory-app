import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const UserDetail = () => {
  const { id } = useParams(); // This gets the user's ID from the URL
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Fetching details for just ONE specific user
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
      .then((response) => response.json())
      .then((data) => setUser(data));
  }, [id]);

  if (!user) {
    return <h2>Loading user details...</h2>;
  }

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <button
        onClick={() => navigate("/home")}
        style={{ marginBottom: "20px", cursor: "pointer" }}
      >
        ← Go Back
      </button>

      <div
        style={{
          border: "1px solid #000",
          padding: "20px",
          borderRadius: "10px",
          maxWidth: "400px",
        }}
      >
        <h2>{user.name}</h2>
        <p>
          <strong>Email:</strong> {user.email}
        </p>
        <p>
          <strong>Phone:</strong> {user.phone}
        </p>
        <p>
          <strong>Company:</strong> {user.company.name}
        </p>
        <p>
          <strong>Website:</strong> {user.website}
        </p>
      </div>
    </div>
  );
};

export default UserDetail;
