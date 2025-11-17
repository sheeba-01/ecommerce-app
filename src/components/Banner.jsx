import React from "react";

const Banner = () => {
  return (
    <section
      className="w-full h-[650px] rounded-xl flex items-center justify-center mb-10 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsLQUmUZfEndfXK9t5_b3PK_NVypKesbigdg&s')",
      }}
    >
      <div className="text-center bg-white/60 px-6 py-4 rounded-lg">
        <h1 className="text-4xl font-bold text-gray-800">Welcome to MyShop</h1>
        <p className="text-gray-700 mt-2">Discover amazing deals today!</p>
        <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
          Shop Now
        </button>
      </div>
    </section>
  );
};

export default Banner;
