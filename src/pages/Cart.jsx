// import { useCart } from "../context/CartContext";

// const Cart = () => {
//   const { cart, removeFromCart } = useCart();

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

//       {cart.length === 0 && <p>No items in cart.</p>}

//       {cart.map((item) => (
//         <div
//           key={item.id}
//           className="flex items-center justify-between border-b py-3"
//         >
//           <div>
//             <h2 className="font-semibold">{item.name}</h2>
//             <p>₹{item.price}</p>
//           </div>

//           <button
//             onClick={() => removeFromCart(item.id)}
//             className="text-red-500 font-bold"
//           >
//             Remove
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Cart;





import { useCart } from "../context/CartContext";

const Cart= () => {
  const { cartItems, removeFromCart } = useCart();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-lg text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.id || Math.random()}
              className="flex items-center justify-between bg-white shadow p-4 rounded-lg"
            >
              <div className="flex items-center space-x-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded object-cover"
                />
                <div>
                  <h2 className="text-xl font-semibold">{item.name}</h2>
                  <p className="text-gray-600">${item.price}</p>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;
