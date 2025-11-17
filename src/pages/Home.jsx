





// import ProductList from "../components/ProductList";
// import Banner from "../components/Banner";
// import FeaturedProducts from "../components/FeaturedProducts";
// import Categories from "../components/Categories";

// const sampleProducts = [
//   { id: 1, name: "Product 1", price: 19.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9hfvZr4YFSZ0aalRMrkEHcmTen2dJJnTLXg&s" },
//   { id: 2, name: "Product 2", price: 29.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSoJFOCF9Yersma4GWZZxtBbc2QofUIFhpI7g&s" },
//   { id: 3, name: "Product 3", price: 39.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlDh5UsXQjKmPTEt5DPTUF3mVBH6d1hhvmqw&s" },
//   { id: 4, name: "Product 4", price: 49.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQG9GWeKNRsyoN7SniUTYcwXUtiP53tKWdQDw&s" },
//   { id: 5, name: "Product 5", price: 70.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtGbK124YYWfS6_Rdjicw9MBJmWveXQCrK6A&s" },
//   { id: 6, name: "Product 6", price: 80.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkYrJTRNbwac-zofboTaLT18PZ9u0K3jFqqw&s" },
//   { id: 7, name: "Product 7", price: 90.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFr2TDJfPyG3TpC6cKcNgG6V7eAvhjcleqrQ&s" },
//   { id: 8, name: "Product 8", price: 120.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTfsMkVSPeaUVo9Y50sCq6bqd0awjKzHitx5g&s" },
//   { id: 9, name: "Product 9", price: 150.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjowNdzuQ1806bzW7r8hxIomff353vr7_wtw&s" },
//   { id: 10, name: "Product 10", price: 200.99, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtU67a3bFFJ8py_NbwHVot62ePJ61LUB1HOw&s" },
// ];

// const Home = () => (
//   <div>
//     {/* Product List Section */}
//     <h1 className="text-3xl font-bold text-center my-6">Featured Products</h1>
//     <ProductList products={sampleProducts} />

//     {/* Banner + Featured + Categories */}
//     <div className="px-6 py-4">
//       <Banner />
//       <FeaturedProducts />
//       <Categories />
//     </div>
//   </div>
// );

// export default Home;





import Banner from "../components/Banner";
import FeaturedProducts from "../components/FeaturedProducts";
import Categories from "../components/Categories";

const Home = () => (
  <div className="px-6 py-4">
    <Banner />
    <FeaturedProducts />
    <Categories />
  </div>
);

export default Home;
