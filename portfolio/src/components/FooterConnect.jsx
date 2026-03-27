import React from 'react';
import './FooterConnect.css';
import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const FooterConnect = () => {
  return (
    <footer className="footer-section" id="contact">
      <div className="container">
        <div className="footer-content">
          <h2 className="footer-title">Let's Connect</h2>
          <p className="footer-desc">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          
          <div className="social-links">
            <a href="https://github.com/Abhinand-Ullas" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="GitHub">
              <FaGithub size={24} />
            </a>
            <a href="https://linkedin.com/in/abhinand-ullas" target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
              <FaLinkedin size={24} />
            </a>
            <a href="mailto:abhinandullas682@gmail.com" className="social-link" aria-label="Email">
              <Mail size={24} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterConnect;
