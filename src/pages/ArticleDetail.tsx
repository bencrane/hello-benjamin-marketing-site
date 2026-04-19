import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { articles } from '../data/dummyData';
import { ArrowLeft } from 'lucide-react';
import { Section } from '../components/Layout/Section';
import { Container } from '../components/Layout/Container';

export const ArticleDetail = () => {
  const { slug } = useParams();
  const article = articles.find(a => a.slug === slug);

  if (!article) {
    return (
      <Section style={{ paddingTop: 'calc(var(--nav-height) + var(--spacing-section))', textAlign: 'center' }}>
        <Container>
          <h1 className="heading-lg">Article not found</h1>
          <Link to="/read" className="btn btn-outline" style={{ marginTop: 'var(--spacing-lg)' }}>Back to Read</Link>
        </Container>
      </Section>
    );
  }

  return (
    <article>
      <Section style={{ paddingTop: 'calc(var(--nav-height) + var(--spacing-xl))', paddingBottom: 'var(--spacing-section)' }}>
        <Container style={{ maxWidth: '900px' }}>
          
          <Link to="/read" className="body-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: 'var(--spacing-2xl)' }}>
            <ArrowLeft size={16} /> Back to all articles
          </Link>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)' }}>
              <span className="tag" style={{ margin: 0 }}>{article.vertical}</span>
              {article.tag && <span className="badge-base">{article.tag}</span>}
            </div>

            <h1 className="heading-lg" style={{ marginBottom: 'var(--spacing-md)' }}>
              {article.title}
            </h1>

            <div className="body-sm" style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-2xl)', color: 'var(--color-text-tertiary)' }}>
              <span>{article.date}</span>
              <span>&bull;</span>
              <span>{article.readTime}</span>
              <span>&bull;</span>
              <span>By Benjamin Media</span>
            </div>

            <div className="article-text">
              <p className="body-lg" style={{ marginBottom: 'var(--spacing-2xl)' }}>
                {article.excerpt}
              </p>
              
              <p>
                When an owner starts thinking about an exit, the first place they invariably turn is their accountant. The logic is sound: CPAs understand the numbers, they've filed the taxes, and they know where all the financial bodies are buried. But there is a fundamental disconnect that costs owners millions every year.
              </p>
              
              <h2 className="heading-sm" style={{ marginTop: 'var(--spacing-3xl)', marginBottom: 'var(--spacing-md)' }}>The Historical Lens vs. The Future Lens</h2>
              
              <p>
                Your accountant's job has historically been tax minimization. Every aggressive deduction, every family member on the payroll, every strategic expense—it all suppressed your bottom line to save you money in April. A buyer, however, isn't interested in your tax strategy. They are buying the future cash flows of your business.
              </p>

              <p>
                This is where the concept of "add-backs" becomes critical. Normalizing EBITDA (Earnings Before Interest, Taxes, Depreciation, and Amortization) requires systematically proving to a buyer that certain expenses will not exist under their ownership. 
              </p>

              <blockquote>
                If you wait until you are sitting across from a PE associate to explain why your continuing ed budget included a week in Aspen, you have already lost leverage.
              </blockquote>
              
              <h2 className="heading-sm" style={{ marginTop: 'var(--spacing-3xl)', marginBottom: 'var(--spacing-md)' }}>The Cost of an Unprepared Book</h2>
              
              <p>
                Financial sponsors (private equity) typically deploy a Quality of Earnings (QoE) process during diligence. A QoE isn't an audit. It is an adversarial investigation into your cash flows. If your books are cash-basis, if personal expenses are heavily commingled, or if you can't tie out your practice management software to your bank statements, the QoE will aggressively discount your add-backs.
              </p>

              <p>
                The bottom line: The number your CPA gave you is a starting point, but it is not enterprise value. Preparing for a transaction means shifting from a tax-minimization mindset to an enterprise-value-maximization mindset at least 12 months before you take your first meeting.
              </p>
            </div>
          </motion.div>
        </Container>
      </Section>
    </article>
  );
};
