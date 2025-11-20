// import React from "react";

// const categories = [
//   { name: "Electronics", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUpIZoQmQgye_RG10_Q08aZ0qeaL3HuFDwQg&s" },
//   { name: "Fashion", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGiVX60WFSiXOgQonuRZ2ajDMjMIWBd7DZdw&s" },
//   { name: "Beauty", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm7QKpzkm4VOXl_q3tDfyfb51P-1tCt4Tlxw&s" },
//   { name: "Home Decor", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTdOOLiQlTVYLNlYa3gqM8Xr2Shb3ZLPGU_g&s" },
// ];

// const Categories = () => {
//   return (
//     <section className="my-10">
//       <h2 className="text-2xl font-bold mb-5">Shop by Category</h2>

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//         {categories.map((cat, index) => (
//           <div
//             key={index}
//             className="border rounded-xl p-4 shadow hover:shadow-lg text-center"
//           >
//             <img
//               src={cat.image}
//               alt={cat.name}
//               className="w-full h-80 object-cover rounded-lg"
//             />
//             <p className="mt-2 font-semibold">{cat.name}</p>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default Categories;





import React from "react";
import { Link } from "react-router-dom";

const categories = [
  { name: "Electronics", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUpIZoQmQgye_RG10_Q08aZ0qeaL3HuFDwQg&s", path: "/electronics" },
  { name: "Fashion", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGiVX60WFSiXOgQonuRZ2ajDMjMIWBd7DZdw&s", path: "/fashion" },
  { name: "Beauty", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRm7QKpzkm4VOXl_q3tDfyfb51P-1tCt4Tlxw&s", path: "/beauty" },
  { name: "Home Decor", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTdOOLiQlTVYLNlYa3gqM8Xr2Shb3ZLPGU_g&s", path: "/home-decor" },
];

const Categories = () => {
  return (
    <section className="my-10">
      <h2 className="text-2xl font-bold mb-5">Shop by Category</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((cat, index) => (
          <Link to={cat.path} key={index}>
            <div className="border rounded-xl p-4 shadow hover:shadow-lg text-center cursor-pointer">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-80 object-cover rounded-lg"
              />
              <p className="mt-2 font-semibold">{cat.name}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;
