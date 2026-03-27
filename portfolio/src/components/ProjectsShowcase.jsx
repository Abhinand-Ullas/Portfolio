import React from 'react';
import './ProjectsShowcase.css';
import { ExternalLink, Smartphone, Activity, ShieldCheck } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const ProjectsShowcase = () => {
  const projects = [
    {
      id: "prawn-sentinel",
      title: "Prawn Sentinel",
      description: "Real-world IoT-based water quality monitoring system using ESP32. Focuses on hardware-software integration for real-time tracking of pH, temperature, TDS, and ORP with Firebase.",
      tags: ["IoT", "ESP32", "React", "Firebase"],
      icon: <Activity size={24} />,
      github: "https://github.com/prawnsentinel"
    },
    {
      id: "lendleaf",
      title: "LendLeaf",
      description: "Award-winning social media platform built in Flutter for readers. A dynamic space to read, review, borrow, and lend books within the community featuring a trust point system.",
      tags: ["Flutter", "Dart", "UI/UX", "Mobile"],
      icon: <Smartphone size={24} />,
      github: "https://github.com/LendLeaf"
    },
    {
      id: "nutrilifeguard",
      title: "NutriLifeguard",
      description: "Full-stack mobile health application designed for robust nutrition and lifestyle analysis in collaboration with researchers. Features Kerala-specific food database and BMI calculation.",
      tags: ["Flutter", "Supabase", "Firebase", "HealthTech"],
      icon: <ShieldCheck size={24} />,
      github: "https://github.com/nutrilifeguard"
    }
  ];

  return (
    <section className="container" id="projects">
      <h2 className="section-title">Featured Projects</h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <div className="project-header">
              <div className="project-icon">
                {project.icon}
              </div>
              <div className="project-links">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository">
                    <FaGithub size={20} />
                  </a>
                )}
              </div>
            </div>
            
            <h3 className="project-title">{project.title}</h3>
            <p className="project-desc">{project.description}</p>
            
            <div className="project-tags">
              {project.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsShowcase;
