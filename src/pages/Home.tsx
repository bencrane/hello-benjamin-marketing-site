import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { articles, sessions, guides, verticals } from '../data/dummyData';
import { ArticleCard, SessionCard, GuideRow, FeaturedArticleBlock } from '../components/Cards';
import { Section } from '../components/Layout/Section';
import { Container } from '../components/Layout/Container';
import { Grid } from '../components/Layout/Grid';
import { Stack } from '../components/Layout/Stack';
import { ArrowRight } from 'lucide-react';

interface HomeProps {
  onReserveClick: () => void;
}

export const Home = ({ onReserveClick }: HomeProps) => {
  const [activeVertical, setActiveVertical] = useState('All');
  
  const featuredArticle = articles.find(a => a.vertical === 'Dental'); // Just pick one
  
  const filteredArticles = activeVertical === 'All' 
    ? articles.slice(0, 6)
    : articles.filter(a => a.vertical === activeVertical).slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <Section style={{ paddingTop: 'calc(var(--nav-height) + var(--spacing-section))', paddingBottom: 'var(--spacing-section)' }}>
        <Container>
          <Grid cols={2} gap="xl">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              style={{ paddingRight: 'var(--spacing-xl)' }}
            >
              <span className="tag" style={{ marginBottom: 'var(--spacing-md)', display: 'inline-block', letterSpacing: '0.1em' }}>THE OWNER'S SIDE OF THE TABLE</span>
              <h1 className="heading-lg" style={{ marginBottom: 'var(--spacing-lg)', fontSize: '3.5rem', lineHeight: '1.1' }}>
                Honest insight for owners thinking about what's next.
              </h1>
              <p className="body-lg" style={{ marginBottom: 'var(--spacing-xl)', fontSize: '1.25rem', color: 'var(--color-text-secondary)', maxWidth: '600px' }}>
                Valuations, exits, deal structures, and the things nobody tells you until it's too late — written for owners, not buyers.
              </p>
              <Stack direction="row" justify="start" gap="md">
                <button className="btn btn-primary" onClick={onReserveClick}>
                  Upcoming sessions <ArrowRight size={18} style={{marginLeft: 8}}/>
                </button>
                <Link to="/read" className="btn btn-outline" style={{ border: '1px solid var(--color-border-strong)' }}>
                  Browse articles
                </Link>
              </Stack>
            </motion.div>
            
            {/* Right side empty or decorative to create the asymmetric composition without massive voids */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              style={{ display: 'none' }} /* Hidden natively but occupies grid space inherently causing asymmetry */
            >
            </motion.div>
          </Grid>
        </Container>
      </Section>

      {/* Featured Article */}
      {featuredArticle && <FeaturedArticleBlock article={featuredArticle} />}

      {/* Content Grid */}
      <Section>
        <Container>
          <Stack direction="row" justify="between" align="center" style={{ marginBottom: 'var(--spacing-xl)' }}>
            <h2 className="heading-md" style={{ marginBottom: 0 }}>Latest Content</h2>
            <Link to="/read" className="body-md" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 500 }}>
              View all <ArrowRight size={16} />
            </Link>
          </Stack>

          <div className="filter-bar">
            {verticals.map(v => (
              <button 
                key={v}
                className={`filter-pill ${activeVertical === v ? 'active' : ''}`}
                onClick={() => setActiveVertical(v)}
              >
                {v}
              </button>
            ))}
          </div>

          <Grid cols={3} gap="xl">
            {filteredArticles.map((article, i) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <ArticleCard article={article} />
              </motion.div>
            ))}
          </Grid>
        </Container>
      </Section>

      {/* Sessions Preview */}
      <Section style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <Container>
          <Stack direction="row" justify="between" align="start" style={{ marginBottom: 'var(--spacing-xl)' }}>
            <div>
              <h2 className="heading-md" style={{ marginBottom: 0 }}>Upcoming Sessions</h2>
              <p className="body-md" style={{ marginTop: 'var(--spacing-sm)' }}>Live, candid conversations with the people who buy businesses like yours.</p>
            </div>
            <Link to="/sessions" className="body-md" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 500 }}>
              View all sessions <ArrowRight size={16} />
            </Link>
          </Stack>

          <Grid cols={2} gap="xl">
            {sessions.slice(0, 2).map((session, i) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <SessionCard session={session} onReserve={onReserveClick} />
              </motion.div>
            ))}
          </Grid>
        </Container>
      </Section>

      {/* Guides Preview */}
      <Section>
        <Container>
          <Grid cols={2} gap="xl">
            {/* Left Column: Title & Link */}
            <div>
              <h2 className="heading-lg" style={{ marginBottom: 'var(--spacing-sm)' }}>Essential Guides</h2>
              <p className="body-lg" style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-lg)' }}>
                Deep dives into the mechanics of medical transitions, structured step-by-step.
              </p>
              <Link to="/guides" className="body-md" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 500, color: 'var(--color-accent-primary)' }}>
                View all guides <ArrowRight size={16} />
              </Link>
            </div>

            {/* Right Column: Guide Rows */}
            <Stack direction="col" gap="md">
              {guides.slice(0, 3).map((guide, i) => (
                <motion.div
                  key={guide.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  style={{ width: '100%' }}
                >
                  <GuideRow guide={guide} />
                </motion.div>
              ))}
            </Stack>
          </Grid>
        </Container>
      </Section>

      {/* Newsletter Bar */}
      <Container style={{ marginBottom: 'var(--spacing-section)' }}>
        <div style={{
          background: 'var(--color-bg-secondary)',
          border: '1px solid var(--color-border-subtle)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--spacing-2xl)',
          marginTop: 'var(--spacing-2xl)'
        }}>
          <Stack direction="row" justify="between" align="center" wrap={true} gap="xl">
            <div>
              <h2 className="heading-sm" style={{ margin: 0, fontFamily: 'var(--font-sans)', fontWeight: 600 }}>The Benjamin Letter</h2>
              <p className="body-md" style={{ marginTop: 'var(--spacing-sm)', color: 'var(--color-text-secondary)' }}>One email a week. The reality of M&A in your vertical.</p>
            </div>
            <form style={{ display: 'flex', gap: 'var(--spacing-md)', flex: '1', maxWidth: '400px' }} onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="form-input" 
                style={{ margin: 0, background: 'var(--color-bg-primary)' }}
                required
              />
              <button type="submit" className="btn btn-primary" style={{ whiteSpace: 'nowrap' }}>Subscribe</button>
            </form>
          </Stack>
        </div>
      </Container>
    </>
  );
};
