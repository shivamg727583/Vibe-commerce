import React, { useContext, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nav = useNavigate();
  const {register} = useContext(AuthContext)

  const submit = async () => {
    try {
      await register( name, email, password );
      nav("/login");
    } catch(e) {
      alert(e.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow p-6 rounded-xl mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Register</h2>
      <input
        className="w-full border p-2 mb-3 rounded"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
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
        className="bg-green-500 text-white w-full py-2 rounded hover:bg-green-600"
      >
        Register
      </button>
      <p className="text-sm text-center mt-3">
        Already have an account?{" "}
        <Link to="/login" className="text-blue-600">
          Login
        </Link>
      </p>
    </div>
  );
}
