import React from "react";
import ProductCard from "../components/ProductCard";

const electronics = [
  {
    id: 1,
    name: "Wireless Headphones",
    image: "https://m.media-amazon.com/images/I/61kFL7ywsZS._SL1500_.jpg",
    price: 1999,
  },
  {
    id: 2,
    name: "Smart Watch",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHO1LF0mA2924MbYjgCr7RYGn9rrBf0CjG8w&s",
    price: 2999,
  },
  {
    id: 3,
    name: "Bluetooth Speaker",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR509w_jGv72fW_2H7rT4l0pNFUXGqhelwqlA&s",
    price: 1499,
  },
  {
    id: 4,
    name: "Gaming Keyboard",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRKSlwoZ4elJ2Ygi2PZKKB-xrUVq0wPSpasjg&s",
    price: 1599,
  },
  {
    id: 5,
    name: "moniter",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSDaYHf95UmlQRBUw8u4a6jHxexuJ-A3tO8uw&s",
    price: 12999,
  },
  {
    id: 6,
    name: "camera",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9r7hF9_NumHAg62mb4K23FB1zChbK9mYTmw&s",
    price: 7999,
  },
  {
    id: 7,
    name: "CPU",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSaGxDyojBswfQZ9sEKiMSu91jobZyOTjHAbQ&s",
    price: 4999,
  },
  {
    id: 8,
    name: "Game costroller",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRWkJWVD390DbrSIbQKhgHd837H-9fUQcUHaQ&s",
    price: 3999,
  },
  {
    id: 9,
    name: "Smartphone",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTpSY6GkFseX_mQhDtjbwcS9zbsHFthT96BQg&s",
    price: 59999,
  },
  {
    id: 10,
    name: "guitar",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb3Rv5mZINM540O-JWnpdH9N9_WuB_an57LA&s",
    price: 99999,
  },
];

const Electronics = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Electronics</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {electronics.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default Electronics;

