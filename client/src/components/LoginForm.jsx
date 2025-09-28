import React, { useState } from "react";

const LoginForm = ({ onClose }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = (event) => {
    event.preventDefault();
    console.log("Login with:", { email, password });
    onClose(); // close modal after login
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
      <form
        onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-6 m-auto items-start 
                   p-10 w-[400px] sm:w-[450px] 
                   text-gray-700 rounded-2xl shadow-2xl 
                   border border-gray-200 bg-white relative"
      >
        {/* Title */}
        <p className="text-3xl font-bold m-auto text-indigo-600">
          Welcome Back
        </p>
        <p className="text-sm text-gray-500 m-auto -mt-4">
          Please login to continue
        </p>

        {/* Email */}
        <div className="w-full">
          <label className="text-sm font-medium">Email</label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="you@example.com"
            className="border border-gray-300 rounded-lg w-full p-3 mt-1 
                       focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            type="email"
            required
          />
        </div>

        {/* Password */}
        <div className="w-full">
          <label className="text-sm font-medium">Password</label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            placeholder="••••••••"
            className="border border-gray-300 rounded-lg w-full p-3 mt-1 
                       focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            type="password"
            required
          />
        </div>

        {/* Forgot password */}
        <div className="w-full flex justify-end text-sm text-indigo-600 cursor-pointer hover:underline">
          Forgot password?
        </div>

        {/* Button */}
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 transition-all 
                     text-white w-full py-3 rounded-lg text-lg font-medium shadow-md"
        >
          Login
        </button>

        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-xl"
        >
          ✕
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
