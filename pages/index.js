import { motion } from "framer-motion";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-gray-800">
      {/* Header */}
      <header className="flex items-center justify-between p-6 border-b">
        <div className="flex items-center space-x-3">
          <Image src="/logo.png" alt="Oniria Logo" width={50} height={50} />
          <h1 className="text-2xl font-serif tracking-wide">ONIRIA</h1>
        </div>
        <nav className="space-x-6 text-lg">
          <a href="#menu" className="hover:text-yellow-600 transition">Menu</a>
          <a href="#shop" className="hover:text-yellow-600 transition">Shop</a>
          <a href="#about" className="hover:text-yellow-600 transition">About</a>
          <a href="#contact" className="hover:text-yellow-600 transition">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center py-24 px-6 bg-gradient-to-b from-yellow-50 to-white">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <h2 className="text-5xl font-serif mb-6">Welcome to Oniria Bakery</h2>
          <p className="text-xl text-gray-600 mb-8 max-w-xl mx-auto">
            Handcrafted pastries, artisan bread, and delightful desserts made fresh every day.
          </p>
          <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-2xl text-lg">
            Explore Our Menu
          </button>
        </motion.div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 px-6 bg-white">
        <h3 className="text-3xl font-serif text-center mb-12">Our Specialties</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { name: "Artisan Bread", img: "/bread.jpg" },
            { name: "French Pastries", img: "/pastries.jpg" },
            { name: "Cakes & Desserts", img: "/cake.jpg" },
          ].map((item, i) => (
            <div key={i} className="rounded-2xl shadow-md hover:shadow-lg transition bg-white">
              <Image src={item.img} alt={item.name} width={400} height={300} className="rounded-t-2xl" />
              <div className="p-4 text-center">
                <h4 className="text-xl font-medium">{item.name}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Shop Section */}
      <section id="shop" className="py-20 px-6 bg-yellow-50">
        <h3 className="text-3xl font-serif text-center mb-12">Order Online</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { name: "Sourdough Loaf", price: "$6.50", img: "/sourdough.jpg" },
            { name: "Croissant Box (6)", price: "$12.00", img: "/croissants.jpg" },
            { name: "Chocolate Cake", price: "$25.00", img: "/chocolate-cake.jpg" },
          ].map((item, i) => (
            <div key={i} className="rounded-2xl shadow-md hover:shadow-lg transition bg-white">
              <Image src={item.img} alt={item.name} width={400} height={300} className="rounded-t-2xl" />
              <div className="p-4 text-center">
                <h4 className="text-xl font-medium">{item.name}</h4>
                <p className="text-lg text-gray-700 mb-4">{item.price}</p>
                <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-4 py-2 rounded-xl text-sm">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-serif mb-6">Our Story</h3>
          <p className="text-lg text-gray-700 leading-relaxed">
            At Oniria, baking is an art. Inspired by timeless traditions and a passion for quality,
            we create baked goods that bring people together. From sunrise to sunset, our ovens are
            always warm, filling the air with the aroma of freshly baked delights.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-yellow-50">
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-3xl font-serif mb-6">Get in Touch</h3>
          <p className="text-lg text-gray-700 mb-8">
            Visit us at our bakery or reach out for custom orders, catering, and special occasions.
          </p>
          <button className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-3 rounded-2xl text-lg">
            Contact Us
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center border-t text-gray-600">
        <p>© {new Date().getFullYear()} Oniria Bakery. All rights reserved.</p>
      </footer>
    </div>
  );
}
