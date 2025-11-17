import React from "react";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "₹1,499",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_NaKfkIbnSWjPewtnqVVKWBKL64S84Q9lgw&s",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "₹2,299",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXrmMzoZht7TtbwYLJL7-gcvBNrlJHhPddhA&s",
  },
  {
    id: 3,
    name: "Shoes",
    price: "₹999",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSi930R2hwTYZoYCqZWD10wEu4maIAayilHA&s",
  },
];

const FeaturedProducts = () => {
  return (
    <section className="my-10">
      <h2 className="text-2xl font-bold mb-5">Featured Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((item) => (
          <div
            key={item.id}
            className="p-4 border rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-80 object-cover rounded-lg"
            />
            <h3 className="mt-3 font-semibold">{item.name}</h3>
            <p className="text-gray-700">{item.price}</p>
            
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;
