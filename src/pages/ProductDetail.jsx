// import { useParams } from "react-router-dom";
// import { useEffect, useState } from "react";
// import { useCart } from "../context/CartContext";

// const ProductDetails = () => {
//   const { id } = useParams();
//   const { addToCart } = useCart();

//   const [product, setProduct] = useState(null);

//   // Example API/data fetch (You can replace with your backend API)
//   useEffect(() => {
//     fetch(`/products.json`)  // or API: `/api/products/${id}`
//       .then((res) => res.json())
//       .then((data) => {
//         const item = data.find((p) => p.id === Number(id));
//         setProduct(item);
//       });
//   }, [id]);

//   if (!product) return <p className="text-center mt-20">Loading...</p>;

//   return (
//     <div className="p-10 max-w-6xl mx-auto">
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

//         {/* Product Image */}
//         <img
//           src={product.image}
//           alt={product.name}
//           className="w-full rounded-xl shadow-lg"
//         />

//         {/* Product Details */}
//         <div>
//           <h1 className="text-4xl font-bold mb-4">{product.name}</h1>

//           <p className="text-2xl text-blue-600 font-semibold mb-4">
//             ₹{product.price}
//           </p>

//           <p className="text-gray-700 mb-6">{product.description}</p>

//           <button
//             className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
//             onClick={() => addToCart(product)}
//           >
//             Add to Cart
//           </button>
//         </div>
//       </div>

//       {/* Related Products */}
//       <h2 className="text-3xl font-bold mt-16 mb-6">Related Products</h2>
//       <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//         {product.related?.map((item) => (
//           <div
//             key={item.id}
//             className="border p-4 rounded-lg shadow hover:shadow-lg cursor-pointer"
//           >
//             <img src={item.image} className="w-full h-40 object-cover rounded" />
//             <h3 className="mt-2 font-semibold">{item.name}</h3>
//             <p className="text-blue-600">₹{item.price}</p>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default ProductDetails;
