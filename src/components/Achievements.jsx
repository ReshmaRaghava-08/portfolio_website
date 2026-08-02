import { FaTrophy, FaCode, FaLaptopCode, FaMedal } from "react-icons/fa";

const achievements = [
  {
    icon: <FaTrophy className="text-4xl text-blue-400" />,
    title: "LeetCode Rating",
    desc: "Maximum Rating: 1314",
  },
  {
    icon: <FaMedal className="text-4xl text-green-400" />,
    title: "CodeChef Rating",
    desc: "Maximum Rating: 1074",
  },
  {
    icon: <FaLaptopCode className="text-4xl text-purple-400" />,
    title: "Hackathons",
    desc: "Google Solution Challenge 2025 & Devastra'25",
  },
];
const Achievements = () => {
  return (
    <section id="achievements" className="bg-slate-950 text-white py-20 px-6">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-center text-blue-400 mb-12">
          Achievements
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {achievements.map((item) => (
            <div
              key={item.title}
              className="bg-slate-800 rounded-2xl p-6 text-center hover:bg-slate-700 transition"
            >
              <div className="flex justify-center mb-4">
                {item.icon}
              </div>

              <h3 className="text-xl font-semibold">
                {item.title}
              </h3>

              <p className="text-gray-300 mt-3">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Achievements;