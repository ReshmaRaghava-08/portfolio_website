import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="min-h-screen bg-slate-950 text-white flex items-center pt-24">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>

          <p className="text-blue-400 text-lg font-semibold">
            Hello, I'm
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold mt-2">
            Reshma Raghava
          </h1>

          <h2 className="text-3xl mt-4 text-gray-300 font-semibold">
Aspiring Software Engineer | Problem Solver | ML Enthusiast
          </h2>

         <p className="mt-8 text-gray-400 leading-8 text-lg">
Final-year Computer Science student at Shri Vishnu Engineering College for Women with a passion for software engineering, data structures and algorithms, and machine learning. I enjoy building real-world applications and continuously improving my problem-solving skills while preparing for Software Development Engineer roles.
</p>

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="/resume.pdf"
              className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg flex items-center gap-2 transition"
            >
              <FaDownload />
              Resume
            </a>

            <a
              href="https://github.com/ReshmaRaghava-08"
              target="_blank"
              rel="noreferrer"
              className="border border-blue-500 px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-600 transition"
            >
              <FaGithub />
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/reshma-raghava-999411293/"
              target="_blank"
              rel="noreferrer"
              className="border border-blue-500 px-6 py-3 rounded-lg flex items-center gap-2 hover:bg-blue-600 transition"
            >
              <FaLinkedin />
              LinkedIn
            </a>

          </div>

        </div>

        {/* Right Side */}
        <div className="flex justify-center">

          <div className="relative">

            <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-20"></div>

            <img
              src="/profile.png"
              alt="Reshma"
              className="relative w-72 h-72 lg:w-96 lg:h-96 rounded-full object-cover border-4 border-blue-500 shadow-2xl"
            />

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;