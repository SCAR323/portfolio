import React, { useEffect, useState } from 'react';
import skillsData from '../data/skills.json';

const Skills = () => {
  const [visibleBars, setVisibleBars] = useState<string[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Delay animation for each skill bar
            const skillBars = entry.target.querySelectorAll('.skill-bar');
            skillBars.forEach((bar, index) => {
              setTimeout(() => {
                const skillName = bar.getAttribute('data-skill');
                if (skillName) {
                  setVisibleBars(prev => [...prev, skillName]);
                }
              }, index * 100);
            });
          }
        });
      },
      { threshold: 0.3 }
    );

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
      observer.observe(skillsSection);
    }

    return () => observer.disconnect();
  }, []);

  const SkillCategory = ({ title, skills, color }: { title: string; skills: any[]; color: string }) => (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
      <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
        <span className={`w-3 h-3 rounded-full bg-${color}-500`}></span>
        {title}
      </h3>
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div key={skill.name} className="skill-bar" data-skill={`${title}-${skill.name}`}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-700 font-medium">{skill.name}</span>
              <span className="text-gray-500 text-sm">{skill.level}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full bg-gradient-to-r from-${color}-400 to-${color}-600 transition-all duration-1000 ease-out`}
                style={{
                  width: visibleBars.includes(`${title}-${skill.name}`) ? `${skill.level}%` : '0%'
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Skills & Technologies
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Here are the technologies and tools I work with regularly
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <SkillCategory
            title="Programming Languages"
            skills={skillsData.programmingLanguages}
            color="blue"
          />
          <SkillCategory
            title="Frameworks & Libraries"
            skills={skillsData.frameworks}
            color="teal"
          />
          <SkillCategory
            title="Databases"
            skills={skillsData.databases}
            color="green"
          />
          <SkillCategory
            title="Tools & Technologies"
            skills={skillsData.tools}
            color="purple"
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;