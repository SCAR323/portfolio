import React from 'react';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Your University Name",
      duration: "2021 - 2025",
      location: "City, State",
      gpa: "8.5/10.0",
      description: "Relevant coursework: Data Structures & Algorithms, Database Management, Software Engineering, Machine Learning, Web Development",
      achievements: [
        "Dean's List for 3 consecutive semesters",
        "Winner of University Hackathon 2023",
        "Active member of Computer Science Society"
      ]
    },
    {
      degree: "Higher Secondary Education (12th)",
      institution: "Your School Name",
      duration: "2019 - 2021",
      location: "City, State",
      gpa: "95.2%",
      description: "Mathematics, Physics, Chemistry with Computer Science",
      achievements: [
        "School topper in Computer Science",
        "National Level Science Olympiad participant"
      ]
    }
  ];

  const certifications = [
    {
      name: "React Developer Certification",
      issuer: "Meta",
      date: "2023",
      icon: "🎓"
    },
    {
      name: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "2023",
      icon: "💻"
    },
    {
      name: "AWS Cloud Practitioner",
      issuer: "Amazon Web Services",
      date: "2023",
      icon: "☁️"
    },
    {
      name: "Google Analytics Certified",
      issuer: "Google",
      date: "2022",
      icon: "📊"
    }
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Education & Certifications
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            My academic journey and professional certifications
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Education */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <GraduationCap className="text-blue-600" size={28} />
              Education
            </h3>

            <div className="space-y-8">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="relative pl-8 pb-8 border-l-2 border-blue-200 last:border-l-0 last:pb-0"
                >
                  <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-600 rounded-full"></div>
                  
                  <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">
                        {edu.degree}
                      </h4>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar size={16} className="mr-1" />
                        {edu.duration}
                      </div>
                    </div>
                    
                    <p className="text-blue-600 font-medium mb-2">{edu.institution}</p>
                    <p className="text-gray-600 text-sm mb-3">{edu.location}</p>
                    
                    <div className="flex items-center gap-4 mb-4">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                        GPA: {edu.gpa}
                      </span>
                    </div>
                    
                    <p className="text-gray-700 mb-4">{edu.description}</p>
                    
                    <div>
                      <h5 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                        <Award size={16} className="text-orange-500" />
                        Key Achievements:
                      </h5>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {edu.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 flex-shrink-0"></span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
              <BookOpen className="text-teal-600" size={28} />
              Certifications
            </h3>

            <div className="grid gap-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="text-2xl">{cert.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 mb-1">
                        {cert.name}
                      </h4>
                      <p className="text-teal-600 font-medium mb-1">{cert.issuer}</p>
                      <p className="text-gray-500 text-sm">{cert.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Additional Info */}
            <div className="mt-8 bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Currently Learning</h4>
              <div className="flex flex-wrap gap-2">
                {['Docker', 'Kubernetes', 'GraphQL', 'React Native'].map((skill) => (
                  <span
                    key={skill}
                    className="bg-white text-gray-700 px-3 py-1 rounded-full text-sm border border-gray-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;