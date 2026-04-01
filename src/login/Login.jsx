import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    if (password !== "1234") {
      alert("Wrong password");
      return;
    }

    if (email === "admin@gmail.com") {
      localStorage.setItem("role", "admin");
      window.dispatchEvent(new Event("auth-change"));
      navigate("/dashboard");
    }

    else if (email === "manager@gmail.com") {
      localStorage.setItem("role", "manager");
      window.dispatchEvent(new Event("auth-change"));
      navigate("/dashboard");
    }

    else if (email === "employee@gmail.com") {
      localStorage.setItem("role", "employee");
      window.dispatchEvent(new Event("auth-change"));
      navigate("/dashboard");
    }

    else {
      alert("Invalid Email");
    }

  };

  return (

    <div className="h-screen flex justify-center items-center bg-gray-100">

      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded shadow-md w-96"
      >

        <h2 className="text-2xl font-bold mb-6 text-center">
          CRM Login
        </h2>

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full border p-2 mb-4 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full border p-2 mb-6 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-gray-900 text-white py-2 rounded hover:bg-gray-700"
        >
          Login
        </button>

      </form>

    </div>
  );
}
