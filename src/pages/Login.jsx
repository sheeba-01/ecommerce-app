// import React from "react";

// const Login = () => {
//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Form submitted!");
//   };

//   return (
//     <div className="flex justify-center items-center h-screen bg-gray-100">
//       <div className="bg-white shadow-lg rounded-lg p-8 w-96">
//         <div className="flex justify-center mb-4">
//           <img
//             src="https://cdn-icons-png.flaticon.com/128/9052/9052137.png"
//             alt="Login"
//             className="w-20 h-20"
//           />
//         </div>

//         <h1 className="text-2xl font-bold text-center mb-4">Log In</h1>

//         <form onSubmit={handleSubmit} className="flex flex-col gap-3">
//           <label>Email</label>
//           <input
//             type="email"
//             className="border rounded p-2"
//             required
//           />

//           <label>Password</label>
//           <input
//             type="password"
//             className="border rounded p-2"
//             required
//           />

//           <button
//             type="submit"
//             className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
//           >
//             Log In
//           </button>
//         </form>

//         <div className="text-center mt-4 text-sm text-gray-600 space-y-2">
//           <p>
//             Don't have an account?
//             <a href="#" className="text-blue-600 underline"> Sign up</a>
//           </p>
//           <a href="#" className="text-blue-600 underline">
//             Forgot password?
//           </a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
