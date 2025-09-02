import {  useState } from "react";
import api  from "../api";
import {useNavigate} from "react-router-dom";

function Login() {
  
  const [email, setEmail] = useState("");
  const [password, setpassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/users/login", { email, password });
      setMessage("Login is successfull");
      navigate("/landing")
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="login">
      <h1>User Login Form</h1>
      {message && <p>{message}</p>}
      <form onSubmit={handleSubmit}>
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

export default Login;
