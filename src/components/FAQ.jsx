import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
    {
        question: "Berapa harga sewa Hiace per harinya?",
        answer: "Harga sewa mulai dari Rp 1.000.000 per 12 jam. Harga sudah termasuk driver dan BBM untuk pemakaian dalam kota. Untuk rute luar kota, silakan hubungi admin kami untuk penawaran terbaik."
    },
    {
        question: "Apakah bisa lepas kunci?",
        answer: "Mohon maaf, saat ini kami hanya melayani penyewaan armada beserta driver profesional kami untuk menjaga kualitas dan kenyamanan perjalanan Anda."
    },
    {
        question: "Bagaimana cara booking armada?",
        answer: "Anda dapat melakukan booking dengan menghubungi nomor WhatsApp resmi kami di 0838 9559 8694. Admin kami akan memeriksa ketersediaan jadwal dan memberikan panduan pembayaran DP (Down Payment)."
    },
    {
        question: "Apakah tersedia fasilitas tambahan?",
        answer: "Ya, setiap armada kami dilengkapi dengan fasilitas standar pariwisata seperti full AC, audio, reclining seat, dan charger port. Kami juga memastikan unit selalu dalam keadaan bersih dan wangi."
    }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleFaq = (index) => {
        if (activeIndex === index) {
            setActiveIndex(null);
        } else {
            setActiveIndex(index);
        }
    };

    return (
        <section id="faq" className="py-16 bg-gray-50">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary mb-4">Pertanyaan yang Sering Diajukan (FAQ)</h2>
                    <p className="text-gray-600">Temukan jawaban untuk pertanyaan umum seputar layanan Rental Hiace Bekasi.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-white border text-left border-gray-200 rounded-lg overflow-hidden"
                        >
                            <button
                                onClick={() => toggleFaq(index)}
                                className="w-full text-left px-6 py-4 flex justify-between items-center focus:outline-none"
                            >
                                <h3 className="font-bold text-gray-800 pr-8">{faq.question}</h3>
                                <div className={`transform transition-transform duration-300 text-primary ${activeIndex === index ? 'rotate-180' : ''}`}>
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                    </svg>
                                </div>
                            </button>

                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="px-6 pb-4 pt-2 border-t border-gray-100 text-gray-600">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
