import React from 'react';
import { motion } from 'framer-motion';

const Warning = () => {
    return (
        <section className="py-8 bg-gray-50">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="bg-white rounded-lg shadow-md p-6 text-center max-w-3xl mx-auto border-t-4 border-yellow-500"
                >
                    <div className="text-yellow-500 text-4xl mb-2">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className="w-10 h-10 mx-auto">
                            <path d="M256 32c14.2 0 27.3 7.5 34.5 19.8l216 368c7.3 12.4 7.3 27.7 .2 40.1S486.3 480 472 480L40 480c-14.3 0-27.6-7.7-34.7-20.1s-7-27.8 .2-40.1l216-368C228.7 39.5 241.8 32 256 32zm0 128c-13.3 0-24 10.7-24 24l0 112c0 13.3 10.7 24 24 24s24-10.7 24-24l0-112c0-13.3-10.7-24-24-24zm32 224a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">WASPADA PENIPUAN !!</h2>
                    <p className="mb-4 text-gray-600">Nomor Admin Resmi Rental Hiace Bekasi</p>
                    <div className="flex justify-center mb-4">
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            href="https://wa.me/6283895598694?text=Halo%20Admin%20Rental%20Hiace%20Bekasi."
                            className="bg-primary hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-full w-full md:w-auto text-center"
                        >
                            0838 9559 8694
                        </motion.a>
                    </div>
                    <p className="text-sm text-gray-500">Rekening Resmi Rental Hiace Bekasi</p>
                    <div className="bg-primary text-white py-2 px-6 rounded-full inline-block mt-2 font-bold">
                        BCA 098 444 7722
                    </div>
                    <p className="text-xs text-gray-500 mt-1">a.n Rental Hiace Bekasi</p>
                </motion.div>
            </div>
        </section>
    );
};

export default Warning;
