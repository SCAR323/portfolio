import React from 'react';
import { Code2, Database, Globe, Smartphone } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Full-Stack Development",
      description: "Proficient in both frontend and backend technologies"
    },
    {
      icon: Database,
      title: "Database Design",
      description: "Experience with SQL and NoSQL database systems"
    },
    {
      icon: Globe,
      title: "Web Technologies",
      description: "Modern frameworks and responsive web design"
    },
    {
      icon: Smartphone,
      title: "Problem Solving",
      description: "Strong analytical and algorithmic thinking skills"
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            About Me
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Learn more about my background, skills, and passion for technology
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Building the Future Through Code
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                I'm a passionate Computer Science student at [Your University], currently in my [Year] year. 
                My journey into programming began during high school, and since then, I've been fascinated by 
                the power of technology to solve real-world problems.
              </p>
              <p>
                Throughout my academic journey, I've developed strong foundations in data structures, algorithms, 
                and software engineering principles. I enjoy working on both frontend and backend development, 
                creating seamless user experiences backed by robust server-side logic.
              </p>
              <p>
                When I'm not coding, you can find me contributing to open-source projects, participating in 
                hackathons, or exploring the latest trends in technology. I'm always eager to learn new 
                technologies and take on challenging projects that push my boundaries.
              </p>
            </div>

            <div className="mt-8">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">What I Bring:</h4>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                  Strong problem-solving and analytical skills
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                  Experience with modern development frameworks
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                  Collaborative mindset and excellent communication
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-teal-500 rounded-full"></span>
                  Continuous learning and adaptation to new technologies
                </li>
              </ul>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => {
              const Icon = highlight.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-teal-500 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {highlight.title}
                  </h4>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {highlight.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;