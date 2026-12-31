export const profile = {
  name: 'Tianna Lopes',
  title: 'Technical Product Owner | Technical Project Manager | Senior Software Engineer',
  tagline:
    'Technical product and project leader with 5+ years shipping web platforms in higher education and enterprise. I turn stakeholder needs into clear backlogs and roadmaps, lead teams of up to 6 developers, and stay hands-on in Vue/Nuxt, React, Angular and AWS.',
  location: 'Boca Raton, FL',
  phone: '604-910-9600',
  email: 'tiannaalinalopes@gmail.com',
  linkedin: 'https://www.linkedin.com/in/tianna-lopes/',
  github: 'https://github.com/TiannaLopes',
  resumePdf: `${process.env.PUBLIC_URL}/Tianna-Lopes-Resume.pdf`,
};

export const education = [
  {
    id: 'osu-mem',
    school: 'Oregon State University',
    location: 'Corvallis, OR',
    degree: 'Master of Engineering Management',
    gpa: '4.0',
    expected: 'Expected June 2027',
  },
  {
    id: 'mville-cs',
    school: 'Manhattanville College',
    location: 'Purchase, NY',
    degree: 'B.S. Computer Science & Marketing',
    gpa: '3.6',
    honors: ['Castle Scholar', "Dean's List", 'Ice Hockey Captain'],
  },
];

export const certifications = [
  {
    id: 'pspo-i',
    name: 'Professional Scrum Product Owner I (PSPO I)',
    issuer: 'Scrum.org',
  },
  {
    id: 'aws-ccp',
    name: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
  },
];

export const experience = [
  {
    id: 'osu-analyst',
    company: 'Oregon State University Ecampus',
    location: 'Corvallis, OR (Remote)',
    role: 'Senior Analyst Programmer (Analyst Programmer III)',
    period: 'May 2023 – Present',
    highlights: [
      'Product owner and technical lead for Group Finder, a Canvas-integrated platform used in 40+ courses by 2,000+ students per term, replacing manual group setup.',
      'Lead a team of 6 developers: own the backlog and priorities, run Gantt and Kanban workflows, review code, coordinate UAT and releases, and mentor developers and a student worker.',
      'Gather and prioritize requirements with 20+ instructors and instructional designers against capacity and release dates.',
      'Led a 1.5-year modernization of the Lecture Studio Scheduler from legacy PHP/React to Nuxt.js on AWS (Amplify, RDS, Lambda, Cognito), adding booking rules, reassignment and analytics that now guide room use and staffing; used daily by 10+ staff.',
      'Designed, built and deployed interactive web apps for 20+ courses; improved delivery efficiency by 20% through Asana and GitHub Projects workflows.',
    ],
    tech: ['Vue.js', 'Nuxt.js', 'AWS', 'Canvas LMS', 'GitHub Projects', 'Asana'],
  },
  {
    id: 'wth-engineer',
    company: 'World Travel Holdings',
    location: 'Fort Lauderdale, FL',
    role: 'Software Engineer',
    period: 'Aug 2021 – May 2023',
    highlights: [
      'Built enterprise applications in Angular, React and Java Spring with REST APIs in Agile sprints with BAs and QA.',
      'Migrated legacy applications to Angular 11 and added OAuth2 and Angular Guards security.',
      'Cut financial report generation and page load times, and brought apps in line with W3C and Section 508 accessibility standards.',
    ],
    tech: ['Angular', 'React', 'Java Spring', 'OAuth2', 'REST APIs'],
  },
];

export const additionalExperience = [
  {
    id: 'heart-to-heart',
    company: 'Heart to Heart',
    location: 'Fort Lauderdale, FL',
    role: 'Volunteer Instructor',
    period: 'Jun 2023 – Present',
    highlights: [
      'Teach weekly technology classes to groups of 6–10 seniors.',
    ],
  },
  {
    id: 'unicreatives',
    company: 'UniCreatives',
    location: 'Corvallis, OR',
    role: 'Developer',
    period: 'Oct 2023 – Jun 2024',
    highlights: [
      'Built a Vue.js freelance marketplace for students, with a PHP backend and Firebase.',
    ],
    tech: ['Vue.js', 'PHP', 'Firebase'],
  },
  {
    id: 'dsml-club',
    company: 'Data Science & ML Club, Manhattanville College',
    location: 'Purchase, NY',
    role: 'Developer',
    period: 'Aug 2020 – May 2021',
    highlights: [
      'Contributed to a computer vision dermatology project reducing patient wait times by 90%.',
    ],
    tech: ['Computer Vision', 'Python', 'Machine Learning'],
  },
];

export const skillGroups = [
  {
    category: 'Product & Delivery',
    skills: [
      'Backlogs',
      'User Stories',
      'Roadmaps',
      'Stakeholder Management',
      'UAT',
      'Releases',
      'Agile / Scrum',
      'Jira',
      'Asana',
    ],
  },
  {
    category: 'Frontend',
    skills: [
      'Vue.js',
      'Nuxt.js',
      'React',
      'Angular',
      'AngularJS',
      'Redux',
      'JavaScript',
      'HTML5',
      'CSS / SASS',
      'Bootstrap',
      'Tailwind',
      'Material UI',
      'Three.js',
    ],
  },
  {
    category: 'Backend & Cloud',
    skills: [
      'AWS (Amplify, Lambda, RDS, Cognito)',
      'Node.js',
      'Java Spring',
      'REST APIs',
      'SQL',
      'Oracle SQL',
      'MongoDB',
      'Firebase',
      'Firestore',
      'ASP.NET',
      'Hibernate',
    ],
  },
  {
    category: 'Tools & Practices',
    skills: [
      'Figma',
      'Tableau',
      'Accessibility (W3C, Section 508)',
      'Git',
      'GitHub',
      'DevOps',
      'Visual Studio Code',
      'SEO',
    ],
  },
];

export const interests = [
  'Ice Hockey',
  'Sci-Fi Reading',
  'Conversational French',
  'Conversational Portuguese',
];
