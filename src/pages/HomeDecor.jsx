import React from "react";
import ProductCard from "../components/ProductCard";

const decor = [
  {
    id: 1,
    name: "Flower Vase",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTMPPfuljeXNFufjpOXng6UGWdGO35zfV0fA&s",
    price: 599,
  },
  {
    id: 2,
    name: "Wall Clock",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6Ga8Fpim8Tc7Z3hCzgTDoc3nqSdjDMVzv-w&s",
    price: 999,
  },
  {
    id: 3,
    name: "Wooden Lamp",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQluP81H3278O_2qbBzXFOrIoXnpeBKyajVSQ&s",
    price: 1899,
  },
  {
    id: 4,
    name: "Cushion Set",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzYAcYUKpb84OmRTOh4NR4fE0Oy9Gm3BRJiw&s",
    price: 999,
  },
  {
    id: 5,
    name: "show piece",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQSXX0PbYxYpyNi7L2q1OTZVYsYnLvDF25IEQ&s",
    price: 799,
  },
  {
    id: 6,
    name: "wall hangings",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREGVE7q1pPkwTEXpAE1MhDrnSNV_75gBhpbQ&s",
    price: 889,
  },
  {
    id: 7,
    name: "show plant",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQrtUeLHQG34J7kmZ2Y33eFi4ZmStA4kYRsg&s",
    price: 899,
  },
  {
    id: 8,
    name: "mirror",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuN9oj9flL9CFPent-FZ1FcK7axOmWwfOYJg&s",
    price: 1999,
  },
];

const HomeDecor = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Home Decor</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {decor.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default HomeDecor;


