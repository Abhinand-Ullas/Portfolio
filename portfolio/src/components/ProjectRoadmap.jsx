import React from 'react';
import './ProjectRoadmap.css';
import { ExternalLink } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const ProjectRoadmap = () => {
  const projects = [
    {
      id: "iist-intern",
      title: "Intern at IIST, Thiruvananthapuram",
      date: "May 2026 - July 2026",
      description: "Summer Intern at Indian Institute of Space Science and Technology (IIST) under Professor Vinoth B R. Developed 'Compressible Flow ToolKit', a cross-platform educational application implementing 5+ compressible-flow analysis modules for aerospace education. Intended for deployment on the Google Play Store.",
      github: null,
      link: null
    },
    {
      id: "nutrilifeguard",
      title: "NutriLifeGuard - Research Collaboration",
      date: "Jan 2026 - June 2026",
      description: "Collaborating with the Home Science Department of St. Teresa’s College, Ernakulam to develop NutriLifeguard, a Flutter-based mobile health application designed for research purposes in nutrition and lifestyle analysis. Implementing backend integration using Supabase and Firebase Authentication, with features including BMI calculation, calorie tracking, and a Kerala-specific food database for personalized dietary insights.",
      github: "https://github.com/Abhinand-Ullas/Health_App",
      link: null
    },
    {
      id: "mysupplyco",
      title: "MySupplyCo - Academic Mini Project",
      date: "Jan 2026 - April 2026",
      description: "Developed a cross-platform mobile application providing real-time inventory visibility for Kerala SupplyCo outlets, enabling users to check product availability, receive restock notifications, and access multilingual, offline-supported services. Built using Flutter, Django, PostgreSQL, and Supabase with a scalable three-layer architecture. Currently a fully functional prototype, with efforts underway to obtain approval from KDISC for real-world implementation.",
      github: "https://github.com/Abhinand-Ullas/Supply_co_app",
      link: null
    },
    {
      id: "blindfold",
      title: "Blindfold - Cybersecurity Tool",
      date: "February 2026",
      description: "Secured Top 5 position in Innovate 2.0 Hackathon conducted by InApp. Developed a Python-based AI digital forensics solution for automated detection and secure handling of sensitive digital media. Integrated face recognition, NSFW, and deepfake detection models in a multi-stage pipeline, and implemented AES-RSA hybrid encryption for case-based secure access.",
      github: null,
      link: "https://www.youtube.com/watch?v=fHt5mt_ZKYw&feature=youtu.be"
    },
    {
      id: "flutterworkshop",
      title: "Conducted Flutter Workshop",
      date: "February 2026",
      description: "Conducted a 3-day Flutter workshop covering Dart fundamentals, core widgets, UI design, and building a To-Do application, mentoring participants in mobile app development. In collaboration with Ideator, GEC Thrissur.",
      github: null,
      link: null,
      certificate: "https://drive.google.com/file/d/1QUkX6t_yyp_ypKU0ItnXsb99VYVckfj3/view?usp=sharing",
      linkedin: "https://www.linkedin.com/posts/abhinand-ullas-p-3060aa319_happy-and-proud-to-share-that-i-along-with-activity-7428048087614492672-r-IR?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFCjPzYBGofgfP80aZRpsg6I3oUm1HgIWGc"
    },
    {
      id: "waterquality",
      title: "IoT Based Water Quality Monitoring System",
      date: "Oct 2025 - Jan 2026",
      description: "Developed a real-world IoT-based water quality monitoring system using ESP32 and sensors (pH, temperature, TDS, ORP) under a K-DISC initiative in collaboration with Vypin Block Panchayath, Ernakulam. Implemented low-power data logging with deep sleep optimization, SD card storage, and WiFi-based data retrieval. Built a prototype real-time monitoring using React and Firebase, supported by extensive field research with farmers.",
      github: "https://github.com/Theerttha/prawn_farming",
      link: null
    },
    {
      id: "lendleaf",
      title: "LendLeaf",
      date: "Summer Startup Festival 2025",
      description: "LendLeaf is a peer-to-peer book sharing platform that enables users to lend and borrow books using a virtual currency system called LeafCoins. Bagged the first prize at IEDC archathon, a national level hackathon held as part of Summer Startup Festival 2025 at GEC Thrissur. Includes recommendation systems, transaction handling, and user interactions.",
      github: "https://github.com/Pixelrick420/community_lib",
      link: null
    },
    {
      id: "calicutcompass",
      title: "Calicut Compass",
      date: "January 2025",
      description: "Product built for the Build for Kozhikode hackathon. A fully functional Android app providing travel spots, food recommendations, municipal services access, typical/current traffic commute times between locations, weather info, and a problem registration system for local panchayats.",
      github: "https://github.com/Abhinand-Ullas/build_kkd",
      link: null
    },
    {
      id: "notesapp",
      title: "Notes App",
      date: "December 2024",
      description: "My first mobile application built using Flutter. A fully functional offline Android notes app focusing on core mechanics including adding, editing, saving, and deleting notes without overcomplicating the UI.",
      github: "https://github.com/DeveloperFusionStudio/Apps",
      link: null
    },
    {
      id: "egadgets",
      title: "E-gadgets",
      date: "Oct - Nov 2024",
      description: "My first project! A front-end e-commerce website exclusively meant for browsing the latest mobile phones and laptops, marking the start of my software development journey.",
      github: "https://github.com/Abhinand-Ullas/E-gadgets",
      link: "https://abhinand-ullas.github.io/E-gadgets/"
    }
  ];

  return (
    <section className="container" id="projects">
      <h2 className="section-title">The Learning Curve</h2>
      
      <div className="roadmap-container">
        {projects.map((item) => (
          <div className="roadmap-item" key={item.id}>
            <div className="roadmap-marker"></div>
            
            <div className="roadmap-content glass-panel">
              <div className="roadmap-header">
                <h3 className="roadmap-title">{item.title}</h3>
                <span className="roadmap-date">{item.date}</span>
              </div>
              
              <p className="roadmap-desc">{item.description}</p>
              
              <div className="roadmap-footer">
                {item.github && (
                  <a href={item.github} target="_blank" rel="noopener noreferrer" className="roadmap-link">
                    <FaGithub size={18} /> GitHub
                  </a>
                )}
                {item.linkedin && (
                  <a href={item.linkedin} target="_blank" rel="noopener noreferrer" className="roadmap-link">
                    <FaLinkedin size={18} /> LinkedIn Post
                  </a>
                )}
                {item.link && (
                  <a href={item.link} target="_blank" rel="noopener noreferrer" className="roadmap-link">
                    <ExternalLink size={18} /> Live Demo
                  </a>
                )}
                {item.certificate && (
                  <a href={item.certificate} target="_blank" rel="noopener noreferrer" className="roadmap-link">
                    <ExternalLink size={18} /> View Certificate
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectRoadmap;
