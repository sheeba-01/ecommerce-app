export default function About() {
  return (
    <div className="p-5">

      {/* IMAGE SECTION WITH TEXT OVERLAY */}
      <section
        className="w-full h-[650px] rounded-xl flex items-center justify-center mb-10 bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR649gpZ3XpfDFHb0DAs-XbO9_Tj-M3rM_pTA&s')",
        }}
      >
        {/* Dark Overlay for better text visibility */}
        <div className="absolute inset-0 bg-sky-200 bg-opacity-40 rounded-xl"></div>

        {/* Text on top */}
        <div className="relative text-center text-black px-5">
          <h1 className="text-4xl font-bold mb-4">About This Project</h1>
          <p className="text-lg mb-2">
            This is a demo e-commerce website created by Sheeba for learning and demonstration
            purposes.
          </p>
          <p className="text-lg">
            Built using React, Vite, and Netlify hosting.
          </p>
        </div>
      </section>

    </div>
  );
}
