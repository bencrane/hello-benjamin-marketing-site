import { Link } from 'react-router-dom';
import { Container } from './Layout/Container';
import './Nav.css';

interface NavProps {
  onSubscribeClick: () => void;
}

export const Nav = ({ onSubscribeClick }: NavProps) => {
  return (
    <header className="nav-header">
      <Container style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="nav-brand">
          <Link to="/">Benjamin<span>.</span></Link>
        </div>
        <nav className="nav-links">
          <Link to="/read" className="nav-link">Read</Link>
          <Link to="/sessions" className="nav-link">Sessions</Link>
          <Link to="/guides" className="nav-link">Guides</Link>
          <Link to="/about" className="nav-link">About</Link>
          <button 
            type="button" 
            className="nav-link subscribe" 
            style={{ border:'none', cursor:'pointer'}}
            onClick={onSubscribeClick}
          >
            Subscribe
          </button>
        </nav>
      </Container>
    </header>
  );
};
