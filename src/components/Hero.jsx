import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-green-50 to-white py-24 px-6 text-center overflow-hidden">
      {/* farming background image */}
      <div className="absolute inset-0 bg-[url('https://img.freepik.com/free-photo/sunny-meadow-landscape_1112-134.jpg?w=360')] bg-cover bg-center opacity-50"></div>

      {/* gradient overlay for premium look */}
      {/* <div className="absolute inset-0 bg-gradient-to-br from-green-100/60 via-white/70 to-green-50/60"></div> */}

      {/* <div className="absolute inset-0 animate-gradient bg-[linear-gradient(120deg,#d1fae5,#ffffff,#ecfdf5)] opacity-70"></div> */}

      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-20 left-10 w-40 h-40 bg-green-200 rounded-full blur-3xl opacity-30"
        />
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 7, repeat: Infinity }}
          className="absolute bottom-20 right-10 w-52 h-52 bg-emerald-300 rounded-full blur-3xl opacity-30"
        />
      </div>

      {/* subtle pattern */}
      <div className="absolute inset-0 opacity-10 bg-[url('/grid.svg')]"></div>

      <div className="relative max-w-4xl mx-auto">
        {/* Heading Animation */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight"
        >
          Smart Farming <span className="text-green-600">Starts Here</span>
        </motion.h1>

        {/* Paragraph Animation */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-6 text-lg text-gray-600"
        >
          Empowering farmers with smart incubators for better control and
          income.
        </motion.p>

        {/* Button Animation */}
        <motion.button
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          className="mt-8 px-8 py-3 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition"
        >
          Get Started
        </motion.button>
      </div>
    </section>
  );
}
