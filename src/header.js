import { useState } from 'react';
import './header.css';

function Header() {
  const [activeSection, setActiveSection] = useState('about');

  return (
    <header className="header">
      <nav className="navbar">
        <ul className="nav-list">
          <li>
            <a 
              href="#about" 
              className={activeSection === 'about' ? 'active' : ''}
              onClick={() => setActiveSection('about')}
            >
              À PROPOS
            </a>
          </li>
          <li>
            <a 
              href="#projects" 
              className={activeSection === 'projects' ? 'active' : ''}
              onClick={() => setActiveSection('projects')}
            >
              PROJETS
            </a>
          </li>
          <li>
            <a 
              href="#updates" 
              className={activeSection === 'updates' ? 'active' : ''}
              onClick={() => setActiveSection('updates')}
            >
              UPDATES
            </a>
          </li>
          <li>
            <a 
              href="#contact" 
              className={activeSection === 'contact' ? 'active' : ''}
              onClick={() => setActiveSection('contact')}
            >
              CONTACT
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;