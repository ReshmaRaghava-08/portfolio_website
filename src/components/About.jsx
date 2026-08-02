const About = () => {
  return (
    <section
      id="about"
      className="bg-slate-900 text-white py-20 px-6"
    >
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold text-blue-400 mb-8">
          About Me
        </h2>

        <p className="text-lg text-gray-300 leading-8">
          I'm <span className="text-white font-semibold">Reshma Raghava</span>,
          a final-year Computer Science student at Shri Vishnu Engineering
          College for Women with a CGPA of <b>9.2</b>.

          <br /><br />

          I am passionate about Software Engineering and enjoy solving
          challenging problems using Data Structures and Algorithms. I have
          built full-stack web applications and machine learning projects,
          strengthening my skills in Python, Java, JavaScript, Node.js,
          Express.js, and MongoDB.

          <br /><br />

          I am actively solving problems on LeetCode and
          CodeChef and am actively preparing for Software Development Engineer
          opportunities.
        </p>

      </div>
    </section>
  );
};

export default About;