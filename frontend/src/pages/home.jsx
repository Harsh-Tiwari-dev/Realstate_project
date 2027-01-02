
import { useState } from "react";

const properties = [
  {
    id: 1,
    title: "Modern Luxury Villa",
    location: "Noida, Uttar Pradesh",
    price: "₹85 Lakh",
    beds: 4,
    baths: 3,
    area: "2,400 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900",
    tag: "For Sale",
  },
  {
    id: 2,
    title: "Premium Family House",
    location: "Greater Noida, UP",
    price: "₹65 Lakh",
    beds: 3,
    baths: 2,
    area: "1,800 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900",
    tag: "Popular",
  },
  {
    id: 3,
    title: "Elegant Modern Home",
    location: "Aligarh, Uttar Pradesh",
    price: "₹45 Lakh",
    beds: 3,
    baths: 2,
    area: "1,500 sq.ft",
    image:
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900",
    tag: "For Sale",
  },
];

function Home() {
  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("All");

  const filteredProperties = properties.filter((property) => {
    const matchesLocation = property.location
      .toLowerCase()
      .includes(location.toLowerCase());

    return matchesLocation;
  });

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* Navbar */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <h1 className="text-2xl font-bold text-blue-700">
            Estate<span className="text-gray-900">Hub.</span>
          </h1>

          <div className="hidden md:flex gap-8 items-center font-medium">
            <a href="#" className="text-blue-700">Home</a>
            <a href="#properties" className="hover:text-blue-700">Properties</a>
            <a href="#about" className="hover:text-blue-700">About</a>
            <a href="#contact" className="hover:text-blue-700">Contact</a>
          </div>

          <div className="flex gap-3">
            <button className="hidden sm:block px-5 py-2 text-blue-700 font-semibold">
              Login
            </button>

            <button className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition">
              Sign Up
            </button>
          </div>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[570px] flex items-center">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "linear-gradient(rgba(10,20,40,0.65),rgba(10,20,40,0.65)),url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600')",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 py-24 w-full text-white">

          <p className="text-blue-300 font-semibold tracking-widest uppercase mb-4">
            Find Your Dream Property
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
            Discover a Place
            <br />
            You'll Love to Call Home.
          </h2>

          <p className="mt-6 text-gray-200 text-lg max-w-xl">
            Find the perfect property for your lifestyle.
            Buy, sell or explore properties with confidence.
          </p>

          {/* Search Box */}
          <div className="bg-white text-gray-800 rounded-xl p-4 mt-10 max-w-4xl shadow-xl">

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

              <div>
                <label className="text-sm font-semibold">
                  Location
                </label>

                <input
                  type="text"
                  placeholder="Enter city or location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full mt-2 p-3 bg-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="text-sm font-semibold">
                  Property Type
                </label>

                <select
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full mt-2 p-3 bg-gray-100 rounded-lg outline-none"
                >
                  <option>All</option>
                  <option>House</option>
                  <option>Apartment</option>
                  <option>Villa</option>
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={() =>
                    document.getElementById("properties").scrollIntoView({
                      behavior: "smooth",
                    })
                  }
                  className="w-full bg-blue-700 text-white p-3 rounded-lg font-semibold hover:bg-blue-800 transition"
                >
                  Search Properties
                </button>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

          {[
            ["1,200+", "Properties Listed"],
            ["850+", "Happy Customers"],
            ["500+", "Properties Sold"],
            ["50+", "Locations Covered"],
          ].map(([number, label]) => (
            <div key={label}>
              <h3 className="text-3xl font-bold text-blue-700">
                {number}
              </h3>
              <p className="text-gray-500 mt-2">{label}</p>
            </div>
          ))}

        </div>
      </section>

      {/* Featured Properties */}
      <section id="properties" className="max-w-7xl mx-auto px-6 py-16">

        <div className="flex flex-col md:flex-row justify-between md:items-end gap-4 mb-10">

          <div>
            <p className="text-blue-700 font-semibold">EXPLORE PROPERTIES</p>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">
              Featured Properties
            </h2>
            <p className="text-gray-500 mt-3">
              Explore our handpicked properties for you.
            </p>
          </div>

          <a href="#properties" className="text-blue-700 font-semibold">
            View All Properties →
          </a>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredProperties.map((property) => (
            <div
              key={property.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
            >

              <div className="relative">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-60 object-cover"
                />

                <span className="absolute top-4 left-4 bg-blue-700 text-white px-3 py-1 rounded-md text-sm">
                  {property.tag}
                </span>
              </div>

              <div className="p-6">

                <p className="text-gray-500 text-sm">
                  📍 {property.location}
                </p>

                <h3 className="text-xl font-bold mt-3">
                  {property.title}
                </h3>

                <h4 className="text-2xl font-bold text-blue-700 mt-4">
                  {property.price}
                </h4>

                <div className="flex justify-between text-sm text-gray-500 border-t mt-5 pt-5">
                  <span>🛏 {property.beds} Beds</span>
                  <span>🛁 {property.baths} Baths</span>
                  <span>📐 {property.area}</span>
                </div>

                <button className="w-full mt-6 border border-blue-700 text-blue-700 py-3 rounded-lg font-semibold hover:bg-blue-700 hover:text-white transition">
                  View Details
                </button>

              </div>
            </div>
          ))}

          {filteredProperties.length === 0 && (
            <p className="col-span-full text-center text-gray-500 py-10">
              No properties found for this location.
            </p>
          )}

        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

          <div>
            <img
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1000"
              alt="Modern property"
              className="rounded-2xl shadow-lg w-full h-96 object-cover"
            />
          </div>

          <div>
            <p className="text-blue-700 font-semibold">WHY CHOOSE US?</p>

            <h2 className="text-3xl md:text-4xl font-bold mt-3">
              Making Real Estate Simple and Stress-Free
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              We help you find the right property with a simple,
              transparent and reliable property search experience.
            </p>

            <div className="mt-7 space-y-4">
              <p>✓ Easy property search</p>
              <p>✓ Verified property information</p>
              <p>✓ Simple buying experience</p>
              <p>✓ Dedicated customer support</p>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <div>
              <h2 className="text-2xl font-bold">
                Estate<span className="text-blue-400">Hub.</span>
              </h2>
              <p className="text-gray-400 mt-4 max-w-sm">
                Your trusted destination for finding your dream property.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Quick Links</h3>
              <div className="space-y-3 text-gray-400">
                <p><a href="#">Home</a></p>
                <p><a href="#properties">Properties</a></p>
                <p><a href="#about">About Us</a></p>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-lg mb-4">Contact Us</h3>
              <p className="text-gray-400">Email: support@estatehub.com</p>
              <p className="text-gray-400 mt-3">Location: India</p>
            </div>

          </div>

          <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-sm">
            © 2027 EstateHub. All rights reserved.
          </div>

        </div>
      </footer>

    </div>
  );
}

export default Home;
