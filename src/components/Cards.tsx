import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import type { Article, Session, Guide } from '../data/dummyData';
import { Stack } from './Layout/Stack';
import './Cards.css';

interface ArticleCardProps {
  article: Article;
}

export const ArticleCard = ({ article }: ArticleCardProps) => {
  return (
    <Link to={`/read/${article.slug}`} className="card article-card" style={{ textDecoration: 'none', color: 'inherit' }}>
      <Stack direction="row" align="center" gap="sm" style={{ marginBottom: 'var(--spacing-sm)' }}>
        <span className="tag" style={{ margin: 0 }}>{article.vertical}</span>
        {article.tag && <span className="badge-base">{article.tag}</span>}
      </Stack>
      <h3 className="card-title heading-sm">{article.title}</h3>
      <p className="card-excerpt body-md">{article.excerpt}</p>
      <div className="card-meta">
        <span>{article.date}</span>
        <span>&bull;</span>
        <span>{article.readTime}</span>
      </div>
    </Link>
  );
};

interface SessionCardProps {
  session: Session;
  onReserve: () => void;
}

export const SessionCard = ({ session, onReserve }: SessionCardProps) => {
  return (
    <div className="card session-card">
      <Stack direction="row" justify="between" align="center" style={{ marginBottom: 'var(--spacing-md)' }}>
        <span className="tag" style={{ margin: 0 }}>{session.vertical}</span>
        <span className="badge-upcoming">Upcoming</span>
      </Stack>
      <h3 className="card-title heading-sm">{session.title}</h3>
      <p className="card-excerpt body-md">{session.description}</p>
      
      <Stack direction="row" align="center" gap="md" className="session-meta" style={{ marginBottom: 'var(--spacing-xl)', flexWrap: 'wrap' }}>
        <span>Live on Zoom</span>
        <span>&bull;</span>
        <span>60 min</span>
        <span>&bull;</span>
        <span>Free for members</span>
      </Stack>
      
      <button className="btn btn-outline" onClick={onReserve} style={{ width: '100%' }}>
        Reserve my spot
      </button>
    </div>
  );
};

interface GuideRowProps {
  guide: Guide;
}

export const GuideRow = ({ guide }: GuideRowProps) => {
  return (
    <a href="#" className="guide-row" onClick={(e) => e.preventDefault()}>
      <div className="guide-icon">
        <FileText size={24} strokeWidth={1.5} />
      </div>
      <div className="guide-content">
        <h4 className="heading-sm" style={{ fontSize: '1.25rem', marginBottom: 'var(--spacing-xs)' }}>
          {guide.title}
        </h4>
        <p className="body-md" style={{ margin: 0 }}>{guide.description}</p>
      </div>
      <div className="guide-chevron">
        <ArrowRight size={20} />
      </div>
    </a>
  );
};

interface FeaturedArticleBlockProps {
  article: Article;
}

export const FeaturedArticleBlock = ({ article }: FeaturedArticleBlockProps) => {
  return (
    <section className="oex-section oex-section--dark featured-article">
      <div className="oex-container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-2xl)', alignItems: 'center' }}>
          <div className="featured-content">
            <span className="tag" style={{ color: 'var(--color-accent-mid)' }}>Featured &bull; {article.vertical}</span>
            <h2 className="heading-md" style={{ marginTop: 'var(--spacing-md)' }}>
              {article.title}
            </h2>
            <p className="body-lg" style={{ maxWidth: '90%' }}>
              {article.excerpt}
            </p>
            <div className="card-meta" style={{ borderTopColor: 'var(--color-border-inverse)', marginTop: 'var(--spacing-xl)' }}>
              <span style={{ color: 'var(--color-bg-primary)' }}>{article.date}</span>
              <span style={{ color: 'var(--color-bg-primary)' }}>&bull;</span>
              <span style={{ color: 'var(--color-bg-primary)' }}>{article.readTime}</span>
            </div>
            <Link to={`/read/${article.slug}`} className="btn btn-primary" style={{ marginTop: 'var(--spacing-xl)', alignSelf: 'flex-start' }}>
              Read article
            </Link>
          </div>
          <div className="featured-decorative" style={{ 
            background: 'var(--color-border-inverse)', 
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            aspectRatio: '16/9',
            maxHeight: '340px',
            marginLeft: 'auto',
            width: '100%'
          }}>
            <div style={{ width: '60px', height: '60px', borderRadius: 'var(--radius-full)', background: 'var(--color-accent-primary)', opacity: 0.6, filter: 'blur(20px)' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};
