export default function CTA() {
    return (
      <section className="relative bg-gradient-to-r from-green-100 to-green-400 text-white py-20 text-center">

  {/* background image */}
  <div className="absolute inset-0 bg-[url('https://png.pngtree.com/thumb_back/fh260/background/20250805/pngtree-silhouette-of-a-farmer-working-in-the-sunset-agriculture-rural-life-image_17679983.webp')] bg-cover bg-center opacity-75"></div>

  {/* overlay for readability */}
  <div className="absolute inset-0 bg-gradient-to-r from-green-100/80 to-green-300/70"></div>

  {/* content */}
  <div className="relative">
    <h2 className="text-3xl md:text-4xl font-bold text-green-900">
      Ready to Transform Your Farm?
    </h2>

    <p className="mt-4 text-lg text-green-800">
      Start your smart farming journey today.
    </p>

    <button className="mt-6 px-8 py-3 bg-green-700 text-white font-semibold rounded-full shadow-lg hover:scale-105 transition">
      Contact Us
    </button>
  </div>

</section>
    );
  }