"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
    const image = false
  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-6">
      {/* Left Side - Big Product */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="relative rounded-2xl overflow-hidden shadow-lg"
      >

        <Image
        
            src={image?"/images/product1.jpg":""}
        
          alt="Featured Product"
          width={600}
          height={600}
          className="object-cover w-full h-[500px]"
        />
        <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-start p-6">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Summer Collection 2025
          </h1>
          <p className="text-white/90 mb-4">
            Upgrade your style with our latest arrivals.
          </p>
          <button className="bg-white text-black px-6 py-2 rounded-xl shadow-md hover:bg-gray-200 transition">
            Shop Now
          </button>
        </div>
      </motion.div>

      {/* Right Side - Two Small Products */}
      <div className="grid gap-6">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-2xl overflow-hidden shadow-lg"
        >
          <Image
            src={image?"/images/product1.jpg":""}
            alt="Product 2"
            width={400}
            height={250}
            className="object-cover w-full h-[240px]"
          />
          <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
            <button className="bg-white text-black px-4 py-2 rounded-lg shadow hover:bg-gray-200 transition">
              View
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative rounded-2xl overflow-hidden shadow-lg"
        >
          <Image
            src={image?"/images/product1.jpg":""}
            alt="Product 3"
            width={400}
            height={250}
            className="object-cover w-full h-[240px]"
          />
          <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
            <button className="bg-white text-black px-4 py-2 rounded-lg shadow hover:bg-gray-200 transition">
              View
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
