import React from 'react';
import { motion } from 'framer-motion';

const Gallery = () => {
    return (
        <section className="py-12 bg-blue-600">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl font-bold text-white mb-8">Gallery Kami</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((item) => (
                        <motion.img
                            key={item}
                            whileHover={{ scale: 1.05 }}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4 }}
                            viewport={{ once: true }}
                            src={`https://placehold.co/300x300/FFFFFF/000000?text=Gallery+${item}`}
                            alt={`Gallery ${item}`}
                            className="rounded shadow border-4 border-white cursor-pointer"
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
