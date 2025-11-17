import React, { useState } from "react";

const LoginForm = () => {
  const [showForm, setShowForm] = useState(false); // state to toggle form visibility

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted!");
  };

  return (
    <div className="relative flex justify-end">
      {/* Login Button */}
      <button
        className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 "
        onClick={() => setShowForm(!showForm)}
      >
        Login
      </button>

      {/* Login Form */}
      {showForm && (
        <div className="absolute top-12 right-0 bg-white shadow-lg rounded-lg p-6 w-80 z-50">
          <div className="flex justify-center mb-4">
            <img
              src="https://cdn-icons-png.flaticon.com/128/9052/9052137.png"
              alt="Login"
              className="w-20 h-20"
            />
          </div>
          <h1 className="text-2xl font-bold text-center mb-4">Log in!</h1>
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <label htmlFor="email">Your email</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email"
              className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Enter your password"
              className="border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <button
              type="submit"
              className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Log in
            </button>
          </form>

          <div className="text-center mt-4 space-y-2 text-sm text-gray-600">
            <p>
              Don't have an account?{" "}
              <a href="#" className="text-blue-600 underline">
                Sign up
              </a>
            </p>
            <p>Login as - </p>
            <p>
              <a href="#" className="text-blue-600 underline">
                Forgot password?
              </a>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginForm;


