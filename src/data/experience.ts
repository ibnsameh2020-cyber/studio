
export type ExperienceItem = {
  id: number;
  date: string;
  title: string;
  company: string;
  description: string;
  longDescription: string;
};

export const experience: ExperienceItem[] = [
    {
        id: 1,
        date: 'Aug 2025 – Present',
        title: 'Strategic Planning & Cost Efficiency Consultant',
        company: 'Saudi Irrigation Organization (SIO)',
        description: 'Leading strategic planning and spending efficiency initiatives.',
        longDescription: 'Advising leadership on strategic planning and spending efficiency. Driving alignment of digital initiatives with national water security goals through robust governance frameworks.',
    },
    {
        id: 2,
        date: 'Aug 2024 – Jul 2025',
        title: 'IT-PMO Consultant',
        company: 'Saudi Irrigation Organization (SIO)',
        description: 'Establishing IT-PMO governance frameworks.',
        longDescription: 'Established IT-PMO governance frameworks to improve project success rates and established the Oct 2024 baseline for PM tool maturity and document control.',
    },
    {
        id: 3,
        date: 'Mar 2023 – Jul 2024',
        title: 'EMEA Region Digital Transformation Consultant',
        company: 'ROSMIMAN®',
        description: 'Advising on large-scale digital process modernization across EMEA.',
        longDescription: 'Led digital transformation roadmaps for complex asset management environments, integrating modern technology stacks and optimizing business processes for scalable growth.',
    },
    {
        id: 4,
        date: 'May 2018 – Feb 2023',
        title: 'MEA Region Senior IT Projects Manager',
        company: 'ESG',
        description: 'Managing enterprise IT infrastructure projects across the Middle East & Africa.',
        longDescription: 'Oversaw a diverse portfolio of IT projects, ensuring high-quality delivery and strategic alignment with organizational objectives across multiple regional jurisdictions.',
    },
    {
        id: 5,
        date: 'Feb 2010 – Mar 2018',
        title: 'KSA Strategic IT PMO Lead (Olympus/PACS)',
        company: 'SALEHIYA HEALTHCARE',
        description: 'Leading enterprise healthcare technology deployments.',
        longDescription: 'Cut commissioning defects 22% against industry baselines under TUV quality standards, across 32 enterprise HIS and PACS projects spanning 122 operating rooms.',
    },
    {
        id: 6,
        date: 'Jan 2006 – Dec 2012',
        title: 'Head of Development / Co-Founder',
        company: 'QASTM Limited (UK)',
        description: 'Strategic leadership and technical development in the UK market.',
        longDescription: 'Co-founded and led the development team, focusing on high-performance web applications and scalable technology solutions for diverse clients in the UK.',
    },
    {
        id: 7,
        date: 'Oct 2002 – Dec 2005',
        title: 'System Support Analyst',
        company: 'SEGAS Union Fenosa Gas (Egypt)',
        description: 'Technical support and systems analysis for major energy infrastructure.',
        longDescription: 'Provided critical systems analysis and support for large-scale energy operations, ensuring reliability and efficiency in complex technical environments.',
    },
];
