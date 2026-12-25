export const CV_URL = `${process.env.PUBLIC_URL}/Ahmed-Farag-CV.pdf`
export const EMAIL = 'ahmed.faragg1211@gmail.com'
export const PHONE = { label: '+20 101 251 9946', href: 'tel:+201012519946' }
export const LINKEDIN = 'https://www.linkedin.com/in/ahmed-farag-2aa7a5203/'
export const GITHUB = 'https://github.com/AhmedFarag12'

export const jobs = [
  {
    company: 'Nahr Development',
    role: 'Software Engineer',
    dates: 'May 2025 – Present',
    place: 'Remote',
    points: [
      'Develop and maintain secure, scalable web applications and RESTful APIs with PHP and Laravel for web and mobile clients.',
      'Design and optimize database schemas, applying clean architecture for testable code.',
      'Deploy Laravel apps on Linux VPS and cPanel/Apache, including WebSockets (Laravel Reverb), queues and cron jobs.',
    ],
  },
  {
    company: 'Tech Village',
    role: 'Software Engineer',
    dates: 'Oct 2024 – Mar 2025',
    place: 'New Cairo, Egypt',
    points: [
      'Built Laravel server-side applications and integrated third-party APIs to extend platform features.',
      'Optimized MySQL databases for query performance; debugged and resolved production issues.',
    ],
  },
]

export const skills = [
  { group: 'DevOps and cloud', items: ['Docker', 'Kubernetes', 'AWS (EC2, VPC, S3, IAM)', 'Terraform', 'Ansible', 'Jenkins', 'GitHub Actions', 'Nginx', 'Linux (Ubuntu)'] },
  { group: 'Servers and monitoring', items: ['Prometheus', 'Grafana', 'Dokploy', 'Vercel', 'Apache', 'cPanel'] },
  { group: 'Back-end', items: ['Laravel', 'Node.js', 'NestJS', 'Express.js', 'FastAPI', 'REST APIs', 'Swagger', 'WebSockets', 'Queue workers', 'Cron jobs'] },
  { group: 'Languages', items: ['PHP', 'JavaScript', 'Python', 'Bash'] },
  { group: 'Databases', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
  { group: 'Architecture', items: ['MVC', 'Repository and Service patterns', 'Clean Architecture', 'RBAC'] },
  { group: 'Integrations', items: ['Payment gateways', 'Twilio', 'Firebase', 'RabbitMQ', 'Hikvision live cameras', 'FFmpeg', 'Bunny.net'] },
  { group: 'Front-end', items: ['React.js', 'Vue.js', 'Livewire', 'Tailwind CSS'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'Docker Compose', 'Postman', 'pytest'] },
]
