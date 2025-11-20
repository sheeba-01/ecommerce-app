






// import React from "react";
// import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
// import SearchIcon from "@mui/icons-material/Search";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../context/CartContext";   // ⭐ Added

// const Navbar = () => {
//   const navigate = useNavigate();
//   const { cartItems } = useCart();   // ⭐ Get cart items count

//   return (
//     <nav className="bg-sky-100 shadow-md px-12 py-6 flex items-center justify-between">
//       {/* Logo + Text */}
//       <div className="flex items-center space-x-3 cursor-pointer">
//         <img
//           src="https://cdn-icons-png.flaticon.com/128/3649/3649291.png"
//           alt="Logo"
//           className="w-14 h-14"
//         />
//         <span className="text-4xl font-bold text-gray-800">MyShop</span>
//       </div>

//       {/* Search bar */}
//       <div className="flex items-center flex-1 mx-4 max-w-md">
//         <input
//           type="text"
//           placeholder="Search products..."
//           className="w-full border border-gray-300 rounded-l-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//         />
//         <button className="bg-blue-500 text-white px-4 py-2 rounded-r-md hover:bg-blue-600">
//           <SearchIcon />
//         </button>
//       </div>

//       {/* Buttons */}
//       <div className="flex items-center space-x-4">

//         {/* ⭐ Cart with badge */}
//         <div className="relative cursor-pointer" onClick={() => navigate("/cart")}>
//           <ShoppingCartIcon className="text-gray-700 text-8xl" />

//           {/* Badge */}
//           {cartItems.length > 0 && (
//             <span className="absolute top-0 right-0 bg-red-500 text-white text-sm w-6 h-6 flex items-center justify-center rounded-full">
//               {cartItems.length}
//             </span>
//           )}
//         </div>

//       </div>
//     </nav>
//   );
// };

// export default Navbar;





import React from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import SearchIcon from "@mui/icons-material/Search";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { cartItems } = useCart();

  return (
    <nav className="bg-sky-100 shadow-md px-12 py-6 flex items-center justify-between">
      {/* Logo + Text */}
      <div className="flex items-center space-x-3 cursor-pointer" onClick={() => navigate("/")}>
        <img
          src="https://cdn-icons-png.flaticon.com/128/3649/3649291.png"
          alt="Logo"
          className="w-14 h-14"
        />
        <span className="text-4xl font-bold text-gray-800">MyShop</span>
      </div>

      {/* Search bar */}
      <div className="flex items-center flex-1 mx-4 max-w-md">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full border border-gray-300 rounded-l-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded-r-md hover:bg-blue-600">
          <SearchIcon />
        </button>
      </div>

      {/* Buttons */}
      <div className="flex items-center space-x-6">

        {/* ⭐ Products Link */}
        <span
          className="text-xl font-medium text-gray-800 cursor-pointer hover:text-blue-600"
          onClick={() => navigate("/products")}
        >
          Products
        </span>
          {/* ⭐ about Link */}
        <span
          className="text-xl font-medium text-gray-800 cursor-pointer hover:text-blue-600"
          onClick={() => navigate("/about")}
        >
          about us
        </span>

        {/* ⭐ Cart with badge */}
        <div className="relative cursor-pointer" onClick={() => navigate("/cart")}>
          <ShoppingCartIcon className="text-gray-700 text-8xl" />
          {cartItems.length > 0 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-sm w-6 h-6 flex items-center justify-center rounded-full">
              {cartItems.length}
            </span>
          )}
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
