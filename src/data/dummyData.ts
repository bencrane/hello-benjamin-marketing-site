export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  content?: string;
  vertical: string;
  date: string;
  readTime: string;
  tag?: string; // DATA or MARKET REPORT
}

export interface Session {
  id: string;
  title: string;
  description: string;
  vertical: string;
  date: string;
}

export interface Guide {
  id: string;
  title: string;
  description: string;
}

export const verticals = ["All", "Dental", "Veterinary", "Optometry", "Med Spa", "Exit Planning"];

export const articles: Article[] = [
  {
    slug: 'dental-group-valuation-2026',
    title: 'What a 4-location dental group actually sells for in 2026',
    excerpt: 'The multiple landscape has shifted dramatically. Here is what buyers are actually paying for multi-location practices this quarter.',
    vertical: 'Dental',
    date: 'April 2026',
    readTime: '4 min read',
  },
  {
    slug: 'vet-consolidation-wave',
    title: 'The vet consolidation wave: who is buying, what they are paying, and what happens after',
    excerpt: 'A clear-eyed look at the PE firms driving the veterinary rollups, their typical terms, and the reality of the 12-month post-sale period.',
    vertical: 'Veterinary',
    date: 'April 2026',
    readTime: '6 min read',
  },
  {
    slug: 'earnouts-explained',
    title: 'Earnouts explained — and why 60% of owners regret agreeing to one',
    excerpt: 'The structure of your earnout dictates whether you will actually see that money. These are the three clauses that matter most.',
    vertical: 'Exit Planning',
    date: 'March 2026',
    readTime: '5 min read',
  },
  {
    slug: 'cpa-vs-buyer-number',
    title: 'Your CPA\'s number vs. a buyer\'s number: why they are different',
    excerpt: 'Your accountant values your business based on past tax efficiency. A buyer values it based on future cash flow. How to bridge the gap.',
    vertical: 'Exit Planning',
    date: 'March 2026',
    readTime: '3 min read',
  },
  {
    slug: 'pe-in-eye-care',
    title: 'Private equity in eye care: a plain-English breakdown',
    excerpt: 'Optometry is currently seeing the highest multiple expansion of any vertical. Here is why the capital is flowing here.',
    vertical: 'Optometry',
    date: 'February 2026',
    readTime: '4 min read',
  },
  {
    slug: 'three-things-loi-leaves-out',
    title: 'Three things every LOI leaves out that cost owners money',
    excerpt: 'The Letter of Intent is just the beginning. The real negotiation happens in the working capital target and the rep & warranty escrow.',
    vertical: 'Exit Planning',
    date: 'February 2026',
    readTime: '5 min read',
  },
  {
    slug: 'q1-2026-dental-acquisition',
    title: 'Q1 2026: Dental acquisition activity by region',
    excerpt: 'Sunbelt practices continue to command a premium, but the Midwest is seeing a surge in platform-building acquisitions.',
    vertical: 'Dental',
    date: 'January 2026',
    readTime: '7 min read',
    tag: 'MARKET REPORT'
  },
  {
    slug: 'veterinary-practice-valuations-data',
    title: 'Veterinary practice valuations: what the data says right now',
    excerpt: 'An analysis of 40 recent veterinary transactions reveals a tightening of multiples but an increase in total deal volume.',
    vertical: 'Veterinary',
    date: 'January 2026',
    readTime: '8 min read',
    tag: 'DATA'
  },
  {
    slug: 'med-spa-profitability-metrics',
    title: 'The three profitability metrics that drive Med Spa valuations',
    excerpt: 'Recurring revenue from memberships now accounts for 40% of the enterprise value in top-tier medical spa acquisitions.',
    vertical: 'Med Spa',
    date: 'December 2025',
    readTime: '4 min read',
  }
];

export const sessions: Session[] = [
  {
    id: 's1',
    title: 'Navigating Dental Rollups',
    description: 'A candid conversation about the current dental DSO landscape, standard equity rolls, and what changes on day one.',
    vertical: 'Dental',
    date: 'May 12, 2026'
  },
  {
    id: 's2',
    title: 'The Realities of Veterinary Exits',
    description: 'Understanding the operational transition and the true expectations of your new clinical directors.',
    vertical: 'Veterinary',
    date: 'May 14, 2026'
  },
  {
    id: 's3',
    title: 'Optometry Multiples Explained',
    description: 'Why optometry is seeing a surge in PE interest, and how to position your practice for maximum enterprise value.',
    vertical: 'Optometry',
    date: 'May 19, 2026'
  },
  {
    id: 's4',
    title: 'Med Spa Expansion & Acquisition',
    description: 'How buyers weight membership recurring revenue vs. high-ticket surgical procedures during diligence.',
    vertical: 'Med Spa',
    date: 'June 02, 2026'
  }
];

export const guides: Guide[] = [
  {
    id: 'g1',
    title: 'The Pre-Exit Readiness Checklist',
    description: 'A 40-point checklist covering financials, operations, and clinical continuity before you go to market.',
  },
  {
    id: 'g2',
    title: 'Understanding Multiples',
    description: 'The difference between trailing and forward EBITDA, and why the multiple is only half the story.',
  },
  {
    id: 'g3',
    title: 'Buyer Types Explained',
    description: 'Strategic buyers, financial sponsors, and search funds. How their capital structures impact your deal.',
  },
  {
    id: 'g4',
    title: 'The Owner\'s NDA Template',
    description: 'A non-disclosure agreement designed specifically to protect practice owners during early conversations.',
  }
];
