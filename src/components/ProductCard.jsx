



// import { useCart } from "../context/CartContext";

// const ProductCard = ({ product }) => {
//   const { addToCart } = useCart();

//   return (
//     <div className="bg-sky-100 shadow-lg rounded-lg p-4 text-center">
//       <img
//         src={product.image}
//         alt={product.name}
//         className="w-full h-80 object-cover rounded-md mb-3"
//       />

//       <h2 className="text-lg font-semibold">{product.name}</h2>
//       <p className="text-gray-600">${product.price}</p>

//       <button
//         onClick={() => addToCart(product)}
//         className="mt-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//       >
//         Add to Cart
//       </button>
//     </div>
//   );
// };

// export default ProductCard;








import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  return (
    <div className="bg-sky-100 shadow-lg rounded-lg p-4 text-center">

      {/* CLICK → Go to Product Details */}
      <div onClick={() => navigate(`/product/${product.id}`)} className="cursor-pointer">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover rounded-md mb-3"
        />
        <h2 className="text-lg font-semibold">{product.name}</h2>
        <p className="text-gray-600">${product.price}</p>
      </div>

      {/* Add to Cart */}
      <button
        onClick={() => addToCart(product)}
        className="mt-3 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;

