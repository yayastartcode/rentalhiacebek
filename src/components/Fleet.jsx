import React from 'react';
import { motion } from 'framer-motion';

const cars = [
    { name: "Toyota Hiace Commuter", price: "Rp 1.000.000", year: "2021", img: "/images/hiacom.jpg", seat: "14 Seat", ac: "AC Ducting", audio: "Audio" },
    { name: "Toyota Hiace Premio", price: "Rp 1.300.000", year: "2022", img: "/images/hiapremio.png", seat: "12 Seat", ac: "AC Ducting", audio: "Audio" },
    { name: "Isuzu Elf Long", price: "Rp 1.300.000", year: "2021", img: "/images/elf.jpg", seat: "19 Seat", ac: "AC Ducting", audio: "Audio" },
];

// Inline SVG icons for reliability
const SeatIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="w-4 h-4 mr-1 flex-shrink-0">
        <path d="M248 48l0 208 48 0 0-197.3c23.9 13.8 40 39.7 40 69.3l0 128 48 0 0-128C384 57.3 326.7 0 256 0L192 0C121.3 0 64 57.3 64 128l0 128 48 0 0-128c0-29.6 16.1-55.5 40-69.3L152 256l48 0 0-208 48 0zM48 288c-26.5 0-48 21.5-48 48l0 96c0 44.2 35.8 80 80 80l288 0c44.2 0 80-35.8 80-80l0-96c0-26.5-21.5-48-48-48L48 288z" />
    </svg>
);
const AcIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="w-4 h-4 mr-1 flex-shrink-0">
        <path d="M224 0c13.3 0 24 10.7 24 24l0 46.1 23-23c9.4-9.4 24.6-9.4 33.9 0s9.4 24.6 0 33.9l-57 57 0 76.5 66.2-38.2 20.9-77.8c3.4-12.8 16.6-20.4 29.4-17s20.4 16.6 17 29.4L373 142.2l37.1-21.4c11.5-6.6 26.2-2.7 32.8 8.8s2.7 26.2-8.8 32.8L397 183.8l31.5 8.4c12.8 3.4 20.4 16.6 17 29.4s-16.6 20.4-29.4 17l-77.8-20.9L272 256l66.2 38.2 77.8-20.9c12.8-3.4 26 4.2 29.4 17s-4.2 26-17 29.4L397 328.2l37.1 21.4c11.5 6.6 15.4 21.3 8.8 32.8s-21.3 15.4-32.8 8.8L373 369.8l8.4 31.5c3.4 12.8-4.2 26-17 29.4s-26-4.2-29.4-17l-20.9-77.8L248 297.6l0 76.5 57 57c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-23-23 0 46.1c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-46.1-23 23c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l57-57 0-76.5-66.2 38.2-20.9 77.8c-3.4 12.8-16.6 20.4-29.4 17s-20.4-16.6-17-29.4L75 369.8 37.9 391.2c-11.5 6.6-26.2 2.7-32.8-8.8s-2.7-26.2 8.8-32.8L51 328.2l-31.5-8.4c-12.8-3.4-20.4-16.6-17-29.4s16.6-20.4 29.4-17l77.8 20.9L176 256l-66.2-38.2L31.9 238.7c-12.8 3.4-26-4.2-29.4-17s4.2-26 17-29.4L51 183.8 13.9 162.4c-11.5-6.6-15.4-21.3-8.8-32.8s21.3-15.4 32.8-8.8L75 142.2l-8.4-31.5c-3.4-12.8 4.2-26 17-29.4s26 4.2 29.4 17l20.9 77.8L200 214.4l0-76.5L143 81c-9.4-9.4-9.4-24.6 0-33.9s24.6-9.4 33.9 0l23 23L200 24c0-13.3 10.7-24 24-24z" />
    </svg>
);
const AudioIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className="w-4 h-4 mr-1 flex-shrink-0">
        <path d="M499.1 6.3c8.1 6 12.9 15.6 12.9 25.7l0 72 0 336 0 72c0 10.1-4.8 19.6-12.9 25.7s-18.5 8.2-28 5.3L304 471.4l0-343.8L471.1 1c9.5-2.8 19.8-0.7 28 5.3zM256 352l0-199.6L51.1 1C41.6-1.8 31.3 .3 22.9 6.3S10 21.9 10 32l0 72L10 440l0 72c0 10.1 4.8 19.6 12.9 25.7s18.5 8.2 28 5.3L256 471.4l0-119.4z" />
    </svg>
);
const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="w-4 h-4 mr-1 flex-shrink-0">
        <path d="M128 0c17.7 0 32 14.3 32 32l0 32 128 0 0-32c0-17.7 14.3-32 32-32s32 14.3 32 32l0 32 48 0c26.5 0 48 21.5 48 48l0 48L0 160l0-48C0 85.5 21.5 64 48 64l48 0 0-32c0-17.7 14.3-32 32-32zM0 192l448 0 0 272c0 26.5-21.5 48-48 48L48 512c-26.5 0-48-21.5-48-48L0 192z" />
    </svg>
);
const WhatsappIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor" className="w-5 h-5">
        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.3-5.1-3.7-10.6-6.5z" />
    </svg>
);
const PhoneIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className="w-5 h-5">
        <path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z" />
    </svg>
);

const Fleet = () => {
    return (
        <section id="armada" className="py-12">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-primary mb-8">Armada Kami</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {cars.map((car, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100"
                        >
                            <div className="bg-gray-100 p-4 relative">
                                <span className="absolute top-2 left-2 bg-blue-100 text-primary text-xs font-bold px-2 py-1 rounded">{car.year}</span>
                                <motion.img
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.3 }}
                                    src={car.img}
                                    alt={car.name}
                                    className="w-full object-contain h-48"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-800 mb-1">{car.name}</h3>
                                <p className="text-primary font-bold text-lg mb-4">{car.price} <span className="text-gray-500 text-sm font-normal">/ 12 Jam</span></p>

                                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-4">
                                    <div className="flex items-center text-primary"><SeatIcon /> <span className="text-gray-600">{car.seat}</span></div>
                                    <div className="flex items-center text-primary"><AcIcon /> <span className="text-gray-600">{car.ac}</span></div>
                                    <div className="flex items-center text-primary"><AudioIcon /> <span className="text-gray-600">{car.audio}</span></div>
                                    <div className="flex items-center text-primary"><CalendarIcon /> <span className="text-gray-600">{car.year}</span></div>
                                </div>

                                <div className="flex justify-between items-center mt-4">
                                    <button className="bg-gray-800 text-white px-4 py-2 rounded text-sm hover:bg-gray-700 w-full mr-2">Detail Mobil</button>
                                    <div className="flex space-x-2">
                                        <a href={`https://wa.me/6283895598694?text=Halo%20Admin%20Rental%20Hiace%20Bekasi,%20saya%20tertarik%20untuk%20booking%20mobil%20${car.name}%20ini.`} target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white w-10 h-10 flex items-center justify-center rounded hover:bg-green-600"><WhatsappIcon /></a>
                                        <a href="tel:083895598694" className="bg-blue-500 text-white w-10 h-10 flex items-center justify-center rounded hover:bg-blue-600"><PhoneIcon /></a>
                                    </div>
                                </div>
                                <p className="text-xs text-center text-gray-400 mt-3">* Harga sudah termasuk driver + BBM dalam kota</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Fleet;
