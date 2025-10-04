import { useState } from "react";
import { signin } from "../api";
import { useNavigate, Link } from "react-router-dom";

export default function Signin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await signin(form);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      navigate("/dashboard");
    } catch (err) {
      setMessage(err.response?.data?.message || "Signin failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-pink-400 via-purple-500 to-indigo-600">
      <form onSubmit={handleSubmit} className="bg-white bg-opacity-90 backdrop-blur-md p-10 rounded-3xl shadow-2xl w-full max-w-md border-t-4 border-pink-500">
        <h2 className="text-3xl font-extrabold mb-6 text-pink-700 text-center drop-shadow-md">Sign In</h2>
        {message && <p className="text-red-500 mb-4 text-center">{message}</p>}

        <input type="email" name="email" placeholder="Email" onChange={handleChange} className="w-full p-3 mb-4 rounded-xl border focus:ring-2 focus:ring-pink-500 outline-none"/>
        <input type="password" name="password" placeholder="Password" onChange={handleChange} className="w-full p-3 mb-6 rounded-xl border focus:ring-2 focus:ring-pink-500 outline-none"/>

        <button type="submit" className="w-full py-3 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-xl shadow-lg transition-all duration-300 transform hover:-translate-y-1 mb-4">Sign In</button>

        <p className="text-center text-gray-700">
          Don't have an account? <Link to="/signup" className="text-green-600 font-semibold hover:underline">Sign Up</Link>
        </p>
      </form>
    </div>
  );
}
