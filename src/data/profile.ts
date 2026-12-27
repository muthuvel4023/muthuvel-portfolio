export const profile = {
  name: 'S. Muthuvel Selvaraj',
  email: 'muthuvelsv2001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muthuvel-selvaraj-35b05a357',
  github: '',     // add your profile URL to show GitHub links
  resumeUrl: '',  // put resume.pdf in /public and set to './resume.pdf'
  location: 'Chennai, Tamil Nadu, India',
};

export const nav = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Contact'];

export const experience = {
  company: 'Particle Black Private Limited', role: 'Software Developer', period: 'June 2024 to present',
  points: [
    'Build and maintain Angular applications for enterprise products.',
    'Develop reusable UI components used to assemble application screens.',
    'Build dynamic and reactive forms with validation and complex form handling.',
    'Integrate REST APIs and work with data grids and enterprise UI components.',
    'Debug issues, improve existing functionality and collaborate on product development.',
  ],
  domains: 'Government welfare, child welfare case management, foster care, provider management, documents and medical information systems.',
  tech: ['Angular', 'TypeScript', 'RxJS', 'Reactive Forms', 'DevExtreme', 'PrimeNG', 'REST APIs'],
};

export const skills = [
  { title: 'Frontend', level: 'Core professional skills', items: ['Angular 12–17', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'RxJS', 'Reactive Forms', 'FormArray', 'Custom validators'] },
  { title: 'UI libraries', level: 'Used for enterprise interfaces', items: ['Angular Material', 'PrimeNG', 'DevExtreme DataGrid', 'Form.io'] },
  { title: 'Backend and data', level: 'Working knowledge, growing', items: ['Node.js', 'Express.js', 'REST API integration', 'PostgreSQL', 'SQL', 'MongoDB (basic)'] },
  { title: 'Tools', level: 'Everyday workflow', items: ['Git', 'GitHub', 'Postman', 'DBeaver', 'VS Code', 'Cursor AI'] },
];

export const projects = [
  { name: 'Enterprise Case Management System', kind: 'Professional work', note: 'Confidential, so no code or demo',
    text: 'An enterprise application for managing cases and their related documents and data.',
    features: ['Dynamic forms', 'Role-based access', 'Case and document management', 'Data grid and API integration'],
    tech: ['Angular', 'TypeScript', 'REST APIs', 'Data grid'], repo: '', demo: '' },
  { name: 'DevPilot AI', kind: 'Concept', note: 'Demo not available yet',
    text: 'A concept for an AI-powered developer productivity tool.',
    features: ['Modern frontend architecture', 'AI integration concept', 'Responsive interface'],
    tech: ['Frontend architecture', 'AI integration'], repo: '', demo: '' },
  { name: 'Developer Portfolio', kind: 'Personal project', note: 'You are viewing it',
    text: 'This site: a responsive, component-based portfolio.',
    features: ['Responsive design', 'Typed content in one file', 'Accessible navigation'],
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'], repo: '', demo: '' },
];

export const journey = [
  { when: '2019 to 2023', what: 'B.E. Computer Science and Engineering', detail: 'Anna University' },
  { when: 'June 2024', what: 'Joined Particle Black as a developer', detail: 'Enterprise Angular applications and dynamic forms' },
  { when: 'Next', what: 'Frontend, Angular or Full Stack role', detail: 'Growing further with Node.js and databases' },
];
