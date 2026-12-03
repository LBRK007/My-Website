import {Link,useNavigate} from "react-router-dom";
import "../App.css";

function Login() {
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        navigate("/");

    }
  return (
  <div className="login">
    <h1>Login</h1>
    <form action="" onSubmit={handleSubmit}>
        <input type="email" placeholder="Enter your email" required />
        <input type="password" placeholder="Enter your password" required />
       <button type="submit">Login</button>
        <Link to="/register" id="register-link">
          Don't have an account? Register
        </Link>
      </form>
    </div>
  );
}

export default Login;
