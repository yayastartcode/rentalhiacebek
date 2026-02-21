import React from 'react';
import { motion } from 'framer-motion';

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="w-5 h-5">
        <path d="M438.6 105.4c12.5 12.5 12.5 32.8 0 45.3l-256 256c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L160 338.7 393.4 105.4c12.5-12.5 32.8-12.5 45.3 0z" />
    </svg>
);
const DollarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" fill="currentColor" className="w-5 h-5">
        <path d="M160 0c17.7 0 32 14.3 32 32l0 35.7c1.6 .3 3.1 .7 4.7 1.1l24.2 7.2c16.9 5.1 26.5 22.9 21.5 39.8s-22.9 26.5-39.8 21.5l-24.2-7.2c-27.1-8.1-56 .6-71.6 21.5c-10.1 13.5-12.8 31-7 46.6c5.3 14.2 17.2 24.4 32.1 27.5l44.2 9.2c34.2 7.1 60.4 31.1 71.1 62.1c5.7 16.5 6 34.2 .5 51c-3.4 10.4-8.8 19.7-15.7 27.7l0 36.3c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-18.5c-7.2-1.7-14.2-4.1-21-7.2l-25.6-11.7c-16-7.3-23.1-26-15.8-42s26-23.1 42-15.8l25.6 11.7c26.5 12.1 56.7 7.8 78.3-11.2c7.3-6.4 10.2-16.3 7.4-25.5c-2.9-9.5-10.7-16.8-20.5-18.8l-44.2-9.2c-37.2-7.7-66.2-35.3-76.1-70.9c-6.8-24.4-4.1-50.8 8.4-72.6c7-12.2 16.5-22.2 27.8-29.8L160 64l0-32c0-17.7 14.3-32 32-32z" />
    </svg>
);
const CarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className="w-5 h-5">
        <path d="M135.2 117.4L109.1 192l293.8 0-26.1-74.6C372.3 104.6 360.2 96 346.6 96L165.4 96c-13.6 0-25.7 8.6-30.2 21.4zM39.6 196.8L74.8 96.3C88.3 57.8 124.6 32 165.4 32l181.2 0c40.8 0 77.1 25.8 90.6 64.3l35.2 100.5c23.2 9.6 39.6 32.5 39.6 59.2l0 144 0 48c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-48L96 400l0 48c0 17.7-14.3 32-32 32l-32 0c-17.7 0-32-14.3-32-32l0-48L0 256c0-26.7 16.4-49.6 39.6-59.2zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64z" />
    </svg>
);

const WhyUs = () => {
    const reasons = [
        { icon: <CheckIcon />, title: "Pelayanan Profesional", desc: "Tim kami siap melayani Anda dengan sepenuh hati dan profesionalisme tinggi." },
        { icon: <DollarIcon />, title: "Harga Kompetitif", desc: "Kami menawarkan harga sewa yang bersaing dengan kualitas pelayanan terbaik." },
        { icon: <CarIcon />, title: "Armada Terawat", desc: "Seluruh unit kami rutin diservis dan dibersihkan sebelum digunakan." }
    ];

    return (
        <section className="py-12 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary mb-2">Kenapa Harus Menggunakan Jasa Kami?</h2>
                </div>
                <div className="flex flex-col md:flex-row items-center gap-10">
                    <div className="w-full md:w-1/2">
                        <div className="grid grid-cols-1 gap-4">
                            {reasons.map((reason, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ x: -50, opacity: 0 }}
                                    whileInView={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.5, delay: index * 0.2 }}
                                    viewport={{ once: true }}
                                    className="flex items-start bg-white p-4 rounded shadow"
                                >
                                    <div className="flex-shrink-0 bg-blue-100 p-3 rounded-full text-primary mr-4">
                                        {reason.icon}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-lg">{reason.title}</h4>
                                        <p className="text-sm text-gray-600">{reason.desc}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2"
                    >
                        <img src="images/ttghia.jpeg" alt="Kenapa Kami" className="rounded-lg shadow-lg w-full" />
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default WhyUs;
