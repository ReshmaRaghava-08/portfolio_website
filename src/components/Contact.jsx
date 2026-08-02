import {
  FaEnvelope,
  FaGithub,
  FaLinkedin,
  FaCode,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="bg-slate-900 text-white py-20 px-6">
      <div className="max-w-5xl mx-auto text-center">

        <h2 className="text-4xl font-bold text-blue-400 mb-6">
          Contact Me
        </h2>

        <p className="text-gray-300 mb-10">
          I'm currently looking for Software Engineer opportunities.
          Feel free to connect with me!
        </p>

        <div className="grid md:grid-cols-2 gap-6">

          <a
            href="mailto:reshmaraghava08@gmail.com"
            className="bg-slate-800 p-5 rounded-xl flex items-center gap-4 hover:bg-slate-700 transition"
          >
            <FaEnvelope className="text-2xl text-red-400" />
            <span>reshmaraghava08@gmail.com</span>
          </a>

          <a
            href="https://github.com/ReshmaRaghava-08"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 p-5 rounded-xl flex items-center gap-4 hover:bg-slate-700 transition"
          >
            <FaGithub className="text-2xl" />
            <span>GitHub</span>
          </a>

          <a
            href="https://www.linkedin.com/in/reshma-raghava-999411293/"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 p-5 rounded-xl flex items-center gap-4 hover:bg-slate-700 transition"
          >
            <FaLinkedin className="text-2xl text-blue-400" />
            <span>LinkedIn</span>
          </a>

          <a
            href="https://leetcode.com/u/reshmaraghava_05/"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 p-5 rounded-xl flex items-center gap-4 hover:bg-slate-700 transition"
          >
            <FaCode className="text-2xl text-yellow-400" />
            <span>LeetCode</span>
          </a>

        </div>

      </div>
    </section>
  );
};

export default Contact;