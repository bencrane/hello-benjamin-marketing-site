import { motion } from 'framer-motion';
import { sessions } from '../data/dummyData';
import { SessionCard } from '../components/Cards';
import { Section } from '../components/Layout/Section';
import { Container } from '../components/Layout/Container';
import { Grid } from '../components/Layout/Grid';

interface SessionsProps {
  onReserveClick: () => void;
}

export const Sessions = ({ onReserveClick }: SessionsProps) => {
  return (
    <>
      <Section variant="dark" style={{ paddingTop: 'calc(var(--nav-height) + var(--spacing-2xl))', paddingBottom: 'var(--spacing-3xl)' }}>
        <Container style={{ textAlign: 'center', maxWidth: '800px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="heading-lg">
              Honest conversations with the people who buy businesses like yours.
            </h1>
            <p className="body-lg" style={{ margin: '0 auto', color: 'rgba(255,255,255,0.7)' }}>
              Live, off-the-record sessions focusing on what happens when institutional capital enters your vertical. No fluff, no sales pitches.
            </p>
          </motion.div>
        </Container>
      </Section>

      <Section style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <Container>
          <Grid cols={2} gap="xl">
            {sessions.map((session, i) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                style={{ height: '100%' }}
              >
                <div style={{ height: '100%' }}>
                  <SessionCard session={session} onReserve={onReserveClick} />
                </div>
              </motion.div>
            ))}
          </Grid>
        </Container>
      </Section>
    </>
  );
};
