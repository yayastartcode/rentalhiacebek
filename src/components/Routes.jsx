import React from 'react';
import { motion } from 'framer-motion';

const routes = [
    { name: "Lembang", img: "https://www.olx.co.id/news/wp-content/uploads/2024/09/7-tempat-wisata-di-lembang.webp", desc: "Nikmati udara sejuk dan pemandangan alam memukau di Lembang. Destinasi wisata yang sangat cocok untuk liburan keluarga atau rombongan kecil." },
    { name: "Jogja", img: "https://asset.kompas.com/crops/QvBRpB3RwO3MzzzyqfoxRs1afDg=/120x0:1039x613/1200x800/data/photo/2021/12/27/61c9b9883a01d.png", desc: "Eksplorasi budaya, seni, kuliner, dan sejarah yang kaya di Kota Pelajar, Yogyakarta. Pengalaman liburan otentik yang tak terlupakan." },
    { name: "Bromo", img: "https://ik.imagekit.io/tvlk/blog/2022/09/Wisata-Gunung-Bromo-Traveloka-Xperience-1.jpg", desc: "Saksikan keindahan matahari terbit yang spektakuler dari Gunung Bromo yang legendaris, memberikan pengalaman petualangan yang luar biasa." },
];

const Routes = () => {
    return (
        <section id="rute" className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary mb-4">Rute Perjalanan Populer</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Kami menyediakan layanan penyewaan armada untuk berbagai rute wisata favorit. Berikut adalah beberapa destinasi populer yang sering dipilih oleh pelanggan kami.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {routes.map((route, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 flex flex-col"
                        >
                            <div className="relative overflow-hidden group">
                                <motion.img
                                    whileHover={{ scale: 1.1 }}
                                    transition={{ duration: 0.4 }}
                                    src={route.img}
                                    alt={`Wisata ${route.name}`}
                                    className="w-full object-cover h-56"
                                />
                                <div className="absolute inset-0 bg-blue-900/20 group-hover:bg-transparent transition duration-300"></div>
                            </div>
                            <div className="p-6 flex-grow flex flex-col">
                                <h3 className="text-xl font-bold text-gray-800 mb-3">{route.name}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-grow">{route.desc}</p>
                                <motion.a
                                    href={`https://wa.me/6283895598694?text=Halo%20Admin%20Rental%20Hiace%20Bekasi,%20saya%20tertarik%20untuk%20memesan%20perjalanan%20rute%20${route.name}.`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="block text-center w-full bg-blue-50 text-primary font-semibold py-2 rounded border border-blue-100 hover:bg-primary hover:text-white transition duration-300"
                                >
                                    Pesan Rute Ini
                                </motion.a>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Routes;
