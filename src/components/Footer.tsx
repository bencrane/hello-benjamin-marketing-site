import { Link } from 'react-router-dom';
import { Container } from './Layout/Container';
import { Stack } from './Layout/Stack';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Stack direction="row" justify="between" align="start" wrap={true} gap="xl">
          <div>
            <div className="footer-brand">Benjamin<span>.</span></div>
            <p className="footer-tagline">The owner's side of the table.</p>
          </div>
          
          <div className="footer-nav">
            <div className="footer-col">
              <Link to="/read" className="footer-link">Read</Link>
              <Link to="/sessions" className="footer-link">Sessions</Link>
              <Link to="/guides" className="footer-link">Guides</Link>
              <Link to="/about" className="footer-link">About</Link>
            </div>
            <div className="footer-col">
              <a href="#" className="footer-link">Terms of Service</a>
              <a href="#" className="footer-link">Privacy Policy</a>
              <a href="#" className="footer-link">Contact</a>
            </div>
          </div>
        </Stack>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Benjamin Media.</p>
          <p>Honest insight for owners thinking about what's next.</p>
        </div>
      </Container>
    </footer>
  );
};
