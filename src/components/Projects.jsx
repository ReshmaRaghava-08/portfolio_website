import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Healthcare Management System",
    description:
      "A full-stack healthcare platform that supports appointment booking, authentication, patient health records, and separate dashboards for patients, doctors, and administrators.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MongoDB"],
    github: "https://github.com/ReshmaRaghava-08/healthcare-management-system",
  },

  {
    title: "Zero-Trust Phishing Website Detection",
    description:
      "Machine learning application that detects phishing websites using Random Forest and 30+ extracted URL features with a Flask-based web interface.",
    tech: ["Python", "Flask", "Random Forest", "Scikit-learn"],
    github: "https://github.com/ReshmaRaghava-08/phishing-detection-system",
  },

  {
    title: "BlueWave Alliance",
    description:
      "Responsive website promoting marine conservation and environmental awareness with a clean user interface.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ReshmaRaghava-08/bluewave-alliance",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="bg-slate-900 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-blue-400 mb-12">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-slate-800 rounded-2xl p-6 shadow-lg hover:-translate-y-2 transition duration-300"
            >
              <h3 className="text-2xl font-semibold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 mb-5">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((item) => (
                  <span
                    key={item}
                    className="bg-blue-600 px-3 py-1 rounded-full text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300"
              >
                <FaGithub />
                View on GitHub
              </a>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;