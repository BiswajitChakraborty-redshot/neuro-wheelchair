import { useEffect, useState, useRef } from 'react';
import { Outlet, Link } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';

const StyledAppBar = styled(AppBar)(({ theme, isScrolled }) => ({
  background: isScrolled ? '#000000' : 'rgba(0, 0, 0, 0.8)', // Solid black on scroll, semi-transparent initially
  boxShadow: isScrolled ? '0 4px 20px rgba(0, 0, 0, 0.4)' : '0 2px 10px rgba(0, 0, 0, 0.2)',
  transition: 'all 0.3s ease',
  borderRadius: isScrolled ? '0 0 20px 20px' : '0', // Curved bottom edges on scroll
  clipPath: isScrolled ? 'polygon(0 0, 100% 0, 100% 90%, 50% 100%, 0 90%)' : 'none', // Wave-like shape on scroll
  padding: isScrolled ? '4px 0' : '8px 0', // Compact on scroll
  borderBottom: isScrolled ? '2px solid rgba(255, 255, 255, 0.1)' : 'none', // Subtle white glow on scroll
}));

const StyledNavLink = styled(Typography)(({ theme }) => ({
  '& a': {
    color: '#FFFFFF',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: 600,
    padding: '8px 16px',
    transition: 'color 0.3s ease',
    position: 'relative',
    '&:hover': {
      color: '#00FFCC', // Neon cyan hover for links
      textShadow: '0 0 5px #00FFCC, 0 0 10px #00FFCC', // Glowing text effect
    },
  },
}));

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const sectionsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      setIsScrolled(window.scrollY > 50);
      sectionsRef.current.forEach((section, index) => {
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(`section${index + 1}`);
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Box
      sx={{
        minHeight: '200vh',
        background: 'linear-gradient(to bottom, #000000 0%, #4B0082 100%)',
        position: 'relative',
        overflow: 'auto',
      }}
    >
      {/* Styled Navigation Bar */}
      <StyledAppBar
        position="fixed"
        sx={{
          width: '100%',
          top: 0,
          zIndex: 1000,
        }}
        isScrolled={isScrolled}
      >
        <Toolbar sx={{ justifyContent: 'space-between', padding: '0 20px' }}>
          <StyledNavLink variant="subtitle1">
            <Link to="/home">Home</Link>
          </StyledNavLink>
          <StyledNavLink variant="subtitle1">
            <Link to="/gps">GPS</Link>
          </StyledNavLink>
          <StyledNavLink variant="subtitle1">
            <Link to="/control">Control</Link>
          </StyledNavLink>
        </Toolbar>
      </StyledAppBar>

      {/* Header Section */}
      <Box
        ref={(el) => (sectionsRef.current[0] = el)}
        sx={{
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: '#FFFFFF',
          position: 'relative',
          zIndex: 1,
        }}
      >
        <Typography
          variant="h1"
          sx={{
            fontSize: '96px',
            fontWeight: 700,
            lineHeight: '1.2',
            marginBottom: '10px',
            textTransform: 'uppercase',
            letterSpacing: '2px',
          }}
        >
          Neuro Wheelchair
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            fontSize: '24px',
            fontWeight: 400,
            color: '#D3D3D3',
            marginTop: '10px',
          }}
        >
          by Code Samurai
        </Typography>
      </Box>

      {/* Problem Statement Section */}
      <Box
        ref={(el) => (sectionsRef.current[1] = el)}
        sx={{
          minHeight: '100vh',
          padding: '50px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: activeSection === 'section2' ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            padding: '20px',
            maxWidth: '600px',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            color: '#FFFFFF',
            borderRadius: '8px',
          }}
        >
          <Typography variant="h2" sx={{ fontSize: '32px', fontWeight: 700, marginBottom: '20px' }}>
            PROBLEM STATEMENT
          </Typography>
          <Typography variant="body1" sx={{ fontSize: '16px', lineHeight: '1.5' }}>
            Accessibility Challenges in Wheelchair Control for People Without Hand Mobility: Wheelchairs with joystick controls have significantly improved mobility for individuals with disabilities. However, these solutions primarily cater to users with functional hand movements, leaving those who are completely paralyzed or without hand mobility with limited or no independent control over their movement. People with conditions such as quadriplegia, muscular dystrophy, or limb loss face challenges in using traditional joystick-operated wheelchairs, relying heavily on caregivers for movement. This lack of autonomy impacts their independence, confidence, and overall quality of life. There is a need for an alternative, hands-free wheelchair control system that enables seamless mobility for individuals who cannot use a joystick. This system should be intuitive, reliable, and adaptable to different levels of disability, ensuring that all individuals have the opportunity for independent movement.
          </Typography>
        </Paper>
      </Box>

      {/* Proposed Solution Section */}
      <Box
        ref={(el) => (sectionsRef.current[2] = el)}
        sx={{
          minHeight: '100vh',
          padding: '50px 20px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: activeSection === 'section3' ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      >
        <Paper
          elevation={3}
          sx={{
            padding: '20px',
            maxWidth: '600px',
            backgroundColor: 'rgba(0, 0, 0, 0.7)',
            color: '#FFFFFF',
            borderRadius: '8px',
          }}
        >
          <Typography variant="h2" sx={{ fontSize: '32px', fontWeight: 700, marginBottom: '20px' }}>
            PROPOSED SOLUTION
          </Typography>
          <Typography variant="body1" sx={{ fontSize: '16px', lineHeight: '1.5' }}>
            Neuro Wheelchair – Hands-Free Mobility Through Brain-Controlled Technology: To address the mobility challenges faced by individuals who cannot use traditional joystick-controlled wheelchairs, we propose the Neuro Wheelchair. This innovative wheelchair harnesses brain-computer interface (BCI) technology to enable users to control their movement through thought alone. By detecting and interpreting brain signals, the Neuro Wheelchair offers a seamless solution for individuals with conditions such as quadriplegia or limb loss to regain their independence without relying on caregivers for movement. The system is intuitive, reliable, and adaptable to different levels of disability, ensuring that all users have the opportunity for independent mobility and an improved quality of life.
          </Typography>
        </Paper>
      </Box>

      <Outlet />
    </Box>
  );
}