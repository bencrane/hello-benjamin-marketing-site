import { useState } from 'react';
import { motion } from 'framer-motion';
import { articles, verticals } from '../data/dummyData';
import { ArticleCard } from '../components/Cards';
import { Section } from '../components/Layout/Section';
import { Container } from '../components/Layout/Container';
import { Grid } from '../components/Layout/Grid';
import { Stack } from '../components/Layout/Stack';

export const Articles = () => {
  const [activeVertical, setActiveVertical] = useState('All');
  
  const filteredArticles = activeVertical === 'All' 
    ? articles
    : articles.filter(a => a.vertical === activeVertical);

  return (
    <>
      <Section style={{ paddingTop: 'calc(var(--nav-height) + var(--spacing-2xl))', paddingBottom: 'var(--spacing-md)' }}>
        <Container>
          <h1 className="heading-lg" style={{ marginBottom: 'var(--spacing-md)' }}>Read</h1>
          <p className="body-lg" style={{ marginBottom: 'var(--spacing-2xl)', maxWidth: '800px' }}>
            Data-backed reporting, market updates, and candid takes on the business of selling your practice.
          </p>

          <Stack direction="row" gap="sm" wrap={true} className="filter-bar">
            {verticals.map(v => (
              <button 
                key={v}
                className={`filter-pill ${activeVertical === v ? 'active' : ''}`}
                onClick={() => setActiveVertical(v)}
              >
                {v}
              </button>
            ))}
          </Stack>
        </Container>
      </Section>

      <Section style={{ paddingTop: 0 }}>
        <Container>
          <Grid cols={3} gap="xl">
            {filteredArticles.map((article, i) => (
              <motion.div
                key={article.slug}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.5) }}
              >
                <ArticleCard article={article} />
              </motion.div>
            ))}
          </Grid>
          
          {filteredArticles.length === 0 && (
            <div style={{ padding: 'var(--spacing-section) 0', textAlign: 'center', color: 'var(--color-text-tertiary)' }}>
              <p className="body-md">No articles found for this vertical. Check back soon.</p>
            </div>
          )}
        </Container>
      </Section>
    </>
  );
};
