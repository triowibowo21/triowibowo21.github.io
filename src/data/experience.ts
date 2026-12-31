import type { ImageMetadata } from 'astro';
import bukalapak from '../images/logo-bukalapak.png';
import kargo from '../images/logo-kargo.png';

export interface Job {
  company: string;
  logo?: ImageMetadata;
  role: string;
  period: string;
  /** Short points shown on the home page. */
  highlights: string[];
  /** Full list shown on the Experience page. */
  details: string[];
}

// Newest first: add a new job at the top. The home page shows the first two.
export const experience: Job[] = [
  {
    company: 'Kargo Technologies',
    logo: kargo,
    role: 'Data Analyst',
    period: 'April 2025 – Present',
    highlights: [
      'Made dashboard queries 97.5% faster with a dedicated data mart built on Airbyte, dbt and Airflow.',
      'Built claim reports and a tracker that enabled a policy shift, reducing claim cost exposure by over 50% year over year.',
    ],
    details: [
      'Optimized the AirAsia Teleport dashboard by developing a dedicated data mart that pre-aggregates calculations and transformations, so the dashboard loads finalized values instantly. The pipeline uses Airbyte for PostgreSQL-to-BigQuery synchronization, dbt for transformations and Airflow for daily ingestion. Query processing speed increased by 97.5%.',
      'Developed claim performance reports and a tracker that classifies top shippers by claim value. The insights enabled a policy shift that reduced claim cost exposure by over 50% year over year, while maintaining shipper trust and preserving profit per shipment.',
    ],
  },
  {
    company: 'Bukalapak',
    logo: bukalapak,
    role: 'Data Analyst',
    period: 'May 2020 – December 2024',
    highlights: [
      'Automated the classification of the top 5% of high-revenue users, cutting churn by 25% and raising virtual product revenue by 9%.',
      'Helped automate the marketplace return process, reducing the interactions needed for a resolution by 60%.',
      'Optimized data models and queries while migrating 141 reports, finishing 20% faster.',
    ],
    details: [
      'Created an automated system to classify the top 5% of high-revenue users for priority service, reducing churn rate by 25% and increasing virtual product revenue by 9%.',
      'Collaborated with the Product and Support teams on automation and admin call features in the marketplace return process, reducing the interactions required for resolution by 60%.',
      'Worked with the business and AI teams on a chatbot that automates phone number change requests in the Mitra Bukalapak app, achieving a 46% resolution rate.',
      'Optimized data models and query logic for faster retrieval and greater accuracy in migrating 141 reports, reducing project completion time by 20%.',
      'Designed ERD schemas, ETL workflows and interactive Tableau dashboards to identify growth opportunities at PT Buka Tumbuh Berbagi (BTB), resulting in a 30% increase in data-driven decision-making.',
      'Optimized emails, in-app messages and outbound calls with campaign vouchers to meet sample size targets, increasing user participation in product and service evaluations by 10%.',
      'Analyzed customer behavior to support strategic decisions and improve satisfaction across products and services.',
    ],
  },
  {
    company: 'Bukalapak',
    logo: bukalapak,
    role: 'Operation Delivery Monitoring',
    period: 'August 2018 – May 2020',
    highlights: [],
    details: [
      'Handled 3,000 transactions pending for 5–9 days and ensured 97% of them were solved.',
      'Used SQL to collect transaction data, speeding up follow-ups with delivery partners by 80% over manual entry.',
      'Provided weekly and monthly reports to evaluate delivery partners and improve transaction processes.',
    ],
  },
];
