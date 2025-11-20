import React from "react";
import ProductCard from "../components/ProductCard";

const fashion = [
  {
    id: 1,
    name: "Women's Hoodie",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXOfq1D0_Tbyw4E4NjIRXN22a0l3Rb0wkMog&s",
    price: 899,
  },
  {
    id: 2,
    name: "Men's Jacket",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxgwRSfB8ExobPYUi4TkCtEdT-PJ1QCJXxDw&s",
    price: 1199,
  },
  {
    id: 3,
    name: "Classic Sneakers",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjrJc1JY6GhoGgHmhaWRcrNGuSg-IhCbSg6A&s",
    price: 1299,
  },
  {
    id: 4,
    name: "Summer Dress",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeqJ86xxIP7blg6lmHJOdMnj6RpoVbVYewbg&s",
    price: 999,
  },
  {
    id: 5,
    name: "gown",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfjAlYVyOosBvPY8-VibQs5CRVRbjsLHhsQg&s",
    price: 1599,
  },
  {
    id: 6,
    name: "kurtis",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTIgOMbFhuAvtrBp39IRNh_P1PoKL9nXNYVQ&s",
    price: 599,
  },
  {
    id: 7,
    name: "jeans",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH262HE5T0InT7_4KP4oIsG44LnMQ90CuRNg&s",
    price: 699,
  },
  {
    id: 8,
    name: "t-shirt",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSurnTozMNFUl0lvmzP-Qzj1FcEPMVtoTX8hw&s",
    price: 599,
  },
];

const Fashion = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Fashion</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {fashion.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default Fashion;

