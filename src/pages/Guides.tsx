import { motion } from 'framer-motion';
import { guides } from '../data/dummyData';
import { GuideRow } from '../components/Cards';
import { Section } from '../components/Layout/Section';
import { Container } from '../components/Layout/Container';
import { Stack } from '../components/Layout/Stack';

export const Guides = () => {
  return (
    <>
      <Section style={{ paddingTop: 'calc(var(--nav-height) + var(--spacing-2xl))', paddingBottom: 'var(--spacing-lg)' }}>
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="heading-lg">Guides</h1>
            <p className="body-lg">
              Actionable, downloaded resources designed to prepare owners for the realities of due diligence, negotiations, and transition structures.
            </p>
          </motion.div>
        </Container>
      </Section>

      <Section style={{ paddingTop: 0 }}>
        <Container style={{ maxWidth: '800px', marginLeft: 0 }}>
          <Stack gap="md">
            {guides.map((guide, i) => (
              <motion.div
                key={guide.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                style={{ width: '100%' }}
              >
                <GuideRow guide={guide} />
              </motion.div>
            ))}
          </Stack>
        </Container>
      </Section>
    </>
  );
};
