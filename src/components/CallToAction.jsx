import React from 'react';
import { motion } from 'framer-motion';

const CallToAction = () => {
    return (
        <section className="py-16 bg-cover bg-center relative" style={{ backgroundImage: "url('images/herohi.jpg')" }}>
            <div className="absolute inset-0 bg-blue-900/75"></div>
            <div className="container mx-auto px-4 relative z-10 text-center text-white">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-4xl font-bold mb-4"
                >
                    Segera Hubungi Kami!
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="text-lg mb-8 max-w-2xl mx-auto"
                >
                    Dapatkan penawaran terbaik untuk perjalanan Anda di Bekasi bersama Rental Hiace Bekasi.
                </motion.p>
                <motion.a
                    href="https://wa.me/6283895598694?text=Halo%20Admin%20Rental%20Hiace%20Bekasi,%20saya%20ingin%20berkonsultasi%20mengenai%20sewa%20armada."
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block bg-yellow-500 hover:bg-yellow-400 text-gray-900 font-bold py-3 px-8 rounded-full transition duration-300"
                >
                    Hubungi via WhatsApp
                </motion.a>
            </div>
        </section>
    );
};

export default CallToAction;
