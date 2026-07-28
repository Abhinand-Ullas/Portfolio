import React from 'react';
import './SkillsGrid.css';
import { Code2, Layers, Wrench } from 'lucide-react';
import { 
  SiPython, SiCplusplus, SiC, SiDart, 
  SiFlutter, SiDjango, SiFigma, SiHtml5, SiCss,
  SiFirebase, SiPostgresql, SiSupabase, SiGit, SiNotion
} from 'react-icons/si';
import { FaJava, FaDatabase } from 'react-icons/fa';

const SkillsGrid = () => {
  const categories = [
    {
      id: "programming",
      title: "Programming",
      icon: <Code2 size={24} />,
      skills: [
        { name: "Python", icon: <SiPython />, color: "#3776AB" },
        { name: "Java", icon: <FaJava />, color: "#ED8B00" },
        { name: "C", icon: <SiC />, color: "#A8B9CC" },
        { name: "C++", icon: <SiCplusplus />, color: "#00599C" },
        { name: "Dart", icon: <SiDart />, color: "#0175C2" },
        { name: "SQL", icon: <FaDatabase />, color: "#F29111" }
      ]
    },
    {
      id: "frameworks",
      title: "Frameworks & UI",
      icon: <Layers size={24} />,
      skills: [
        { name: "Flutter", icon: <SiFlutter />, color: "#02569B" },
        { name: "Django", icon: <SiDjango />, color: "#092E20" },
        { name: "Figma", icon: <SiFigma />, color: "#F24E1E" },
        { name: "HTML", icon: <SiHtml5 />, color: "#E34F26" },
        { name: "CSS", icon: <SiCss />, color: "#1572B6" }
      ]
    },
    {
      id: "tools",
      title: "Tools & DB",
      icon: <Wrench size={24} />,
      skills: [
        { name: "Firebase", icon: <SiFirebase />, color: "#FFCA28" },
        { name: "PostgreSQL", icon: <SiPostgresql />, color: "#4169E1" },
        { name: "Supabase", icon: <SiSupabase />, color: "#3ECF8E" },
        { name: "Git", icon: <SiGit />, color: "#F05032" },
        { name: "Notion", icon: <SiNotion />, color: "#FFFFFF" }
      ]
    }
  ];

  return (
    <section className="container" id="skills">
      <h2 className="section-title">Technical Skills</h2>
      
      <div className="skills-grid">
        {categories.map((category) => (
          <div className="skill-category" key={category.id}>
            <h3 className="category-title">
              <span className="category-icon">{category.icon}</span>
              {category.title}
            </h3>
            
            <div className="skill-items">
              {category.skills.map((skill, index) => (
                <div 
                  key={index} 
                  className="skill-tag"
                  style={{ 
                    '--brand-color': skill.color,
                    '--hover-color': `${skill.color}50` // 50 is hex transparency ~30%
                  }}
                >
                  <div className="skill-logo">{skill.icon}</div>
                  <span className="skill-name">{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsGrid;
