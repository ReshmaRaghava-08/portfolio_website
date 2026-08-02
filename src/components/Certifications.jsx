const certifications = [
  "NPTEL - Cyber Security and Privacy",
  "NPTEL - Social Network Analysis",
  "NPTEL - Large Language Models",
  "Infosys Springboard - Cryptography",
];

const Certifications = () => {
  return (
    <section className="bg-slate-900 text-white py-20 px-6">
      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-blue-400 mb-10">
          Certifications
        </h2>

        <div className="space-y-5">

          {certifications.map((certificate) => (
            <div
              key={certificate}
              className="bg-slate-800 p-5 rounded-xl"
            >
              {certificate}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Certifications;