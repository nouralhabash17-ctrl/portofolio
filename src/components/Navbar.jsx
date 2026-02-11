import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FiMoon, FiSun } from 'react-icons/fi';
import './Navbar.css';

export default function Navbar({ darkMode, toggleDarkMode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Aboutme', id: 'aboutme' },
    { name: 'Education', id: 'education' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    if (location.pathname === '/') {
      setActiveSection('home');
    } else if (location.pathname === '/projects') {
      setActiveSection('projects');
    }

    if (location.pathname !== '/') return;

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const scrollSections = ['aboutme', 'education', 'contact'];
      let found = false;

      scrollSections.forEach((id) => {
        const section = document.getElementById(id);
        if (section) {
          const top = section.offsetTop - 100;
          const bottom = top + section.offsetHeight;
          if (window.scrollY >= top && window.scrollY < bottom) {
            setActiveSection(id);
            found = true;
          }
        }
      });
      if (!found) {
        const firstSection = document.getElementById(scrollSections[0]);
        if (firstSection && window.scrollY < firstSection.offsetTop - 100) {
          setActiveSection('home');
        } else {
          setActiveSection(''); 
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  // Scroll Section handler
  const handleScrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
    setActiveSection(id);
  };

 
  const handleClick = (link) => {
    if (link.path) {
      navigate(link.path);
      setActiveSection(link.path); 
    } else if (link.id) {
      if (location.pathname !== '/') navigate('/');
      setTimeout(() => handleScrollTo(link.id), 100);
    }
  };

  return (
    <nav className={`navbar ${darkMode ? 'dark' : ''} ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-logo" onClick={() => handleClick({ path: '/' })}>
        Laura
      </div>

      <ul className="navbar-links">
        {links.map((link) => (
          <li key={link.name}>
            {link.path ? (
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive || activeSection === link.path ? 'scroll-link active' : 'scroll-link'
                }
              >
                {link.name}
              </NavLink>
            ) : (
              <button
                className={`scroll-link ${activeSection === link.id ? 'active' : ''}`}
                onClick={() => handleClick(link)}
              >
                {link.name}
              </button>
            )}
          </li>
        ))}
      </ul>

      <div className="dark-toggle" onClick={toggleDarkMode}>
        {darkMode ? <FiSun size={22} /> : <FiMoon size={22} />}
      </div>
    </nav>
  );
}