import React from 'react'
import { navLinks } from '..';

function Navbar() {
    const [scrolled,setScrolled] = React.useState(false);
    React.useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 10;
            setScrolled(isScrolled);
        };
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);
  return (
    <header className={`navbar  ${scrolled ? 'scrolled' : 'not-scrolled'}`}>
      <div className="inner">
        <a href="#hero" className='logo' >Abduqader Morad 

        </a>
        <nav className='desktop'>
          <ul>
            {navLinks.map((item, index) =>(
              <li key={index}><a href={item.link} className='group'>
                <span>{item.name}</span>
                <span className='underline'></span>
                </a>
                </li>
            ))}
          </ul>
        </nav>
            <a href="#contact" className='contact-btn  group'>
                <div className='inner'>
                    <span className='contact-text'>Contact Me</span>
                </div>
            </a>

      </div>
    </header>
  )
}

export default Navbar
