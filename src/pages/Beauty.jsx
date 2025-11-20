import React from "react";
import ProductCard from "../components/ProductCard";

const beauty = [
  {
    id: 1,
    name: "Moisturizer Cream",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS68lJFmmXOMzr1NLcgKbjZ35EAX5CGpRWaeg&s",
    price: 499,
  },
  {
    id: 2,
    name: "Face Serum",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT28WE7d_Bneep2HTqROl69TshoNNfSMmZpNA&s",
    price: 699,
  },
  {
    id: 3,
    name: "Matte Lipstick",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR7tmu_kgtStAznfe65wf2mBuTd6DGdlJ8sFQ&s",
    price: 299,
  },
  {
    id: 4,
    name: "Hair Oil",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIRuJTA6BhXdvvHj5RZuzfD8Bg5ldGf08VCA&s",
    price: 599,
  },
  {
    id: 5,
    name: "power",
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPVPSTkqLwtSYqezZbZ8hg4Ef_hZSajZqIvA&s",
    price: 689,
  },
  {
    id: 6,
    name: "blush",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS50Zyoxcly3TxmUaYOS0H76zBbAxBYM0p73w&s",
    price: 369,
  },
  {
    id: 7,
    name: "eyeliner",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTb1DbvJSct9rJteGxYbMARN5QE91JL_Q4T9Q&s",
    price: 399,
  },
  {
    id: 8,
    name: "nail polish",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm1oty1caf7FJKmYRABhLTCMfi8S7y_ImSlw&s",
    price: 359,
  },
];

const Beauty = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Beauty</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {beauty.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

export default Beauty;
