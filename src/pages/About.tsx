import { motion } from 'framer-motion';
import { Section } from '../components/Layout/Section';
import { Container } from '../components/Layout/Container';

export const About = () => {
  return (
    <>
      <Section style={{ paddingTop: 'calc(var(--nav-height) + var(--spacing-3xl))', paddingBottom: 'var(--spacing-3xl)' }}>
        <Container style={{ maxWidth: '800px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="heading-lg" style={{ marginBottom: 'var(--spacing-xl)' }}>About Benjamin</h1>
            
            <div className="body-lg" style={{ color: 'var(--color-text-primary)' }}>
              <p style={{ marginBottom: 'var(--spacing-lg)' }}>
                Benjamin is an independent editorial resource for business owners navigating practice transitions, valuations, and private equity engagement across healthcare verticals.
              </p>
              
              <p style={{ marginBottom: 'var(--spacing-lg)' }}>
                The M&A landscape in dental, veterinary, optometry, and med spa sectors is rapidly institutionalizing. As an owner, the information asymmetry between you and the buyer is absolute. They execute dozens of acquisitions a quarter; you will likely only sell your practice once. 
              </p>
              
              <p>
                We exist to close that gap. By providing candid, data-backed reporting and hosting off-the-record sessions with active institutional buyers, we put you squarely on the owner's side of the table.
              </p>
            </div>
          </motion.div>
        </Container>
      </Section>
    </>
  );
};
