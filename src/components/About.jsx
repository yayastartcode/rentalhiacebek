import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section className="py-12 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary mb-2">Tentang Kami</h2>
                    <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
                </div>
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-gray-700 text-center leading-relaxed"
                >
                    <p className="mb-4">
                        Rental Hiace Bekasi adalah penyedia jasa sewa Hiace dan kendaraan terpercaya di Bekasi. Kami menyediakan berbagai jenis armada kendaraan yang bersih, terawat, dan nyaman untuk menemani perjalanan bisnis maupun wisata Anda.
                    </p>
                    <p>
                        Dengan dukungan driver yang profesional, ramah, dan berpengalaman, kami berkomitmen untuk memberikan pelayanan terbaik dan pengalaman perjalanan yang tak terlupakan. Keamanan dan kenyamanan Anda adalah prioritas utama kami.
                    </p>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
