import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section id="home" className="relative h-screen md:h-[600px] flex items-center justify-center text-center text-white pt-20 overflow-hidden">
            <div
                className="absolute inset-0 z-0 bg-cover bg-center"
                style={{
                    backgroundImage: "linear-gradient(rgba(0, 86, 179, 0.8), rgba(0, 86, 179, 0.6)), url('images/herohi.jpg')"
                }}
            />

            <div className="container mx-auto px-4 relative z-10">
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-4xl md:text-5xl font-bold mb-4"
                >
                    Rental Hiace Bekasi
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-xl mb-8 max-w-2xl mx-auto"
                >
                    Sewa Hiace dan Sopir Profesional di Bekasi, Nyaman dan Terpercaya untuk Setiap Perjalanan Anda
                </motion.p>
                <motion.a
                    href="https://wa.me/6283895598694?text=Halo%20Admin%20Rental%20Hiace%20Bekasi,%20saya%20tertarik%20menyewa%20armada."
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.3, delay: 0.6 }}
                    className="inline-block bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded-full shadow-lg"
                >
                    Pesan Sekarang
                </motion.a>
            </div>
        </section>
    );
};

export default Hero;
