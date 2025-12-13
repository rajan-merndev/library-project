import { FaBookOpen, FaUsers, FaLightbulb } from "react-icons/fa";

function About() {
  const aboutPoints = [
    {
      icon: <FaBookOpen className="text-purple-600 text-3xl" />,
      title: "Vast Library",
      description: "Thousands of books across genres and languages, curated for learners of all ages."
    },
    {
      icon: <FaUsers className="text-purple-600 text-3xl" />,
      title: "Community Driven",
      description: "Join a community of book lovers and lifelong learners."
    },
    {
      icon: <FaLightbulb className="text-purple-600 text-3xl" />,
      title: "Innovative Learning",
      description: "Engaging resources, interactive courses, and expert guidance."
    }
  ];

  return (
    <section id="about" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-12">About LibraryWallah</h2>

        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left — Text */}
          <div className="space-y-6">
            <p className="text-gray-700 text-lg">
              LibraryWallah is dedicated to fostering a love for reading and learning. Our mission is to provide easy access to knowledge and resources for everyone, everywhere.
            </p>
            <p className="text-gray-700 text-lg">
              We believe in community, innovation, and the power of education to transform lives.
            </p>
          </div>

          {/* Right — Features */}
          <div className="grid gap-6">
            {aboutPoints.map((point, index) => (
              <div key={index} className="flex items-start gap-4 p-6 bg-gray-50 rounded-2xl shadow-lg hover:shadow-2xl transition-shadow">
                <div>{point.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">{point.title}</h3>
                  <p className="text-gray-600">{point.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
