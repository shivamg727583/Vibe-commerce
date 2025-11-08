import React, { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();
 const { login } = useContext(AuthContext);


  const submit = async () => {
    try {
     await login( email, password );
      nav("/");
    } catch(e){
      alert(e.data.message || "Invalid credentials");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow p-6 rounded-xl mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Login</h2>
      <input
        className="w-full border p-2 mb-3 rounded"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        className="w-full border p-2 mb-3 rounded"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        onClick={submit}
        className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600"
      >
        Login
      </button>
      <p className="text-sm text-center mt-3">
        Don't have an account?{" "}
        <Link to="/register" className="text-blue-600">
          Register
        </Link>
      </p>
    </div>
  );
}
