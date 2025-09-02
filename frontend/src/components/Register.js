import {  useState } from "react";
import  api  from "../api";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/users/register", { name, email, password });
      setMessage("Registration is successfull");
      setName("");
      setEmail("");
      setpassword("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="register">
      <h1>User Register Form</h1>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required></input>
        </div>
        <div>
          <label>Email:</label>
          <input type="email" value={email}onChange={(e) => setEmail(e.target.value)}required></input>
        </div>
        <div>
          <label>Password:</label>
          <input type="password" value={password}onChange={(e) => setpassword(e.target.value)}required></input>
        </div>
        <button type="submit">Register Now</button>
      </form>
    </div>
  );
}

export default Register;
