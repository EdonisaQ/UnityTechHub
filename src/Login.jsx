import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { code } = useParams(); 

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      email.trim().toLowerCase() === "edonisaqerimi1@gmail.com" &&
      password.trim() === "libriimat1"
    ) {
      localStorage.setItem("isLoggedIn", "true");
      navigate(`/${code}/admin`);
    } else {
      setError("Access restricted to authorized email only!");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#020C1B] text-white">
      <form
        onSubmit={handleLogin}
        className="bg-[#0A1628] p-10 rounded-3xl shadow-2xl w-[380px] border border-[#1a2a3d]"
      >
        <h1 className="text-3xl font-bold mb-4 text-center text-white">
          Welcome back
        </h1>
        <p className="text-gray-400 mb-6 text-center">
          Sign in to continue learning.
        </p>

        {error && <p className="text-red-400 mb-4 text-center">{error}</p>}

        <div className="mb-4">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="w-full px-4 py-3 rounded-2xl bg-[#13233b] border border-[#2a3b4d] text-white placeholder-gray-400 focus:outline-none focus:border-[#00bf8f] focus:ring-2 focus:ring-[#00bf8f]/30 transition-all"
          />
        </div>

        <div className="mb-6 relative">
          <input
            type={showPwd ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="w-full px-4 py-3 rounded-2xl bg-[#13233b] border border-[#2a3b4d] text-white placeholder-gray-400 focus:outline-none focus:border-[#00bf8f] focus:ring-2 focus:ring-[#00bf8f]/30 transition-all"
          />
          <button
            type="button"
            onClick={() => setShowPwd((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-400 hover:text-[#00bf8f]"
          >
            {showPwd ? "Hide" : "Show"}
          </button>
        </div>

        <button
          type="submit"
          className="w-full bg-[#00bf8f] hover:bg-[#00e6a0] text-black font-semibold py-3 rounded-2xl transition"
        >
          Sign in →
        </button>

        <p className="text-center text-gray-500 mt-6 text-sm">
          By continuing, you accept our Terms and Privacy Policy.
        </p>
      </form>
    </div>
  );
}
