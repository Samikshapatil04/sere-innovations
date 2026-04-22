export default function Audience() {
    return (
      <section className="bg-emerald-100 py-16">
        <div className="max-w-5xl mx-auto text-center px-4">
          <h2 className="text-2xl font-semibold mb-6">
            Who is this for?
          </h2>
  
          <div className="flex flex-wrap justify-center gap-4">
            {["Farmers", "Agri-entrepreneurs", "Rural Youth"].map((a, i) => (
              <span key={i} className="bg-white px-4 py-2 rounded-full shadow text-gray-700">
                {a}
              </span>
            ))}
          </div>
        </div>
      </section>
    );
  }