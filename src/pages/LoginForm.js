import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

const LoginForm = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const submitForm = async (event) => {
    event.preventDefault();
    const userDetails = { username, password };
    const url = "https://apis.ccbp.in/login";

    const options = {
      method: "POST",
      body: JSON.stringify(userDetails),
    };

    const response = await fetch(url, options);
    const data = await response.json();

    if (response.ok === true) {
      // This saves a "key" so the computer remembers us
      Cookies.set("jwt_token", data.jwt_token, { expires: 30 });
      alert("Login Successful! You are a pro!");
      navigate("/home");
    } else {
      alert("Oops! Something went wrong. Check your name or password.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Login to NextWave Project</h1>
      <form onSubmit={submitForm}>
        <label htmlFor="user">USERNAME</label>
        <br />
        <input
          id="user"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br />
        <br />

        <label htmlFor="pass">PASSWORD</label>
        <br />
        <input
          id="pass"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default LoginForm;
