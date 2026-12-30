import { Briefcase, MapPin, Calendar } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import type { Experience } from '../types';

const experiences: Experience[] = [
  {
    id: '1',
    title: 'Freelance Developer',
    company: 'Self-Employed',
    location: 'Dubai, UAE',
    duration: 'Jan 2025 - Present',
    responsibilities: [
      'Worked with 15+ clients, handling full-cycle development, requirement gathering, and smooth delivery across diverse projects.',
      'Closed 90% of deals through strong communication, negotiation, and expectation management.',
      'Managed finances & multi-team collaboration, improving revenue stability by 35% and achieving 98% on time delivery.',
      'Built scalable products ecommerce stores, enterprise systems, event booking apps, and portfolio sites boosting client operations by 40%.',
      'Delivered secure, maintainable solutions using React.js, Flask, Node.js, MongoDB, AWS, and Docker.'   
    ],
    achievements: [
      'Worked with 15+ clients, closing 90% of deals through clear communication & negotiation.',
      'Delivered diverse projects—ecommerce, enterprise shops, event booking improving client efficiency by 40%.',
      'Managed finances & multi-person teams, achieving 98% on time delivery'
    ], 
    technologies: ['React.js', 'Flask', 'Python', 'JavaScript','Docker', 'AWS','Figma','Websockets','Postman','Express.js' ,'MongoDB','Node.js', 'MySQL' ,'next.js' ,'Tailwind CSS' ,'HTML', 'CSS' , 'Blender','Three.js', 'GSAP' ,'Framer Motion' ,'Chakra UI' ,'git', 'GitHub' ]
  },
  {
    id: '2',
    title: 'Software Development Engineer (Internship)',
    company: 'BarqLabs',
    location: 'Remote',
    duration: 'Aug 2025 - Present',
    responsibilities: [
      'Optimized full-stack web platform, boosting load speed by ~45% and improving workflow efficiency across the app.',
      'Revamped UI/UX, increasing user engagement and task completion rates by 30%+ through modern design patterns.',
      'Streamlined client communication & delivery, cutting turnaround time by 25% and improving satisfaction scores.',
      'Established proactive maintenance pipelines, reducing production issues by 40% and ensuring high system uptime.',
      'Leading development of a secure, scalable Cash Management System, handling end-to-end architecture, performance tuning, and UX flow.'  
    ],
    achievements: [
      'Improved web performance by 45% through workflow and system optimization.',
      'Upgraded UI/UX, increasing user engagement by 30%.',
      'Helped other interns in performing operations'
    ],
    technologies: ['React.js', 'Flask', 'Python', 'JavaScript','Docker', 'AWS','Figma','Websockets','Postman','git', 'GitHub' ]
  },
  {
    id: '3',
    title: 'SDE Intern',
    company: 'Pioneer Foundations Pvt. Ltd.',
    location: 'Powai, Mumbai',
    duration: 'Dec 2024 - Mar 2025',
    responsibilities: [
      'Developed a Flask-based web application for CIDCO, enabling streamlined survey data collection, advanced filtering, QA/QC checks, and validation workflows.',
      'Designed clean and intuitive Figma UI/UX prototypes, ensuring smooth navigation and efficient user flows across all modules.',
      'Optimized MySQL database architecture, improving query performance, data consistency, and overall system reliability.',
      'Built a scalable admin management dashboard, supporting role-based access, data monitoring, and workflow tracking.',
      'Delivered a seamless end-to-end solution, integrating backend logic, UI design, and database workflows into a robust production-ready system.'
    ],
    achievements: [
      'Built a Flask app for CIDCO, improving survey workflow efficiency by 50%.',
      'Boosted UX clarity by 35% with optimized Figma designs.',
      'Enhanced MySQL performance by 40% through workflow and query optimization.'
    ],
    technologies: ['React.js', 'Flask', 'Python', 'JavaScript','Figma','Websockets','Postman','Express.js' ,'MySQL','Node.js','git', 'GitHub']
  },
  {
    id: '4',
    title: 'Python Developer (Internship)',
    company: 'Visual Labs Pvt. Ltd.',
    location: 'Mazgaon, Mumbai',
    duration: 'Jun 2024 - Aug 2024',
    responsibilities: [
      'Developed and integrated core e-commerce modules including product management, dynamic cart handling, and a secure checkout flow—using React.js, Flask, and MongoDB.',
      'Implemented an AI-driven product recommendation engine, improving personalization and user engagement across the platform.',
      'Designed efficient API workflows and optimized database interactions to ensure smooth, high performance browsing and purchasing experiences.',
      'Built modular, scalable frontend components and clean backend architecture, enabling easy feature expansion and maintainability.'
    ],
    achievements: [
      'Built core e-commerce flows, improving user efficiency by 45%.',
      'Added AI recommendations, boosting engagement by 30%.',
      'Optimized React–Flask–MongoDB stack for a 40% performance gain.'
    ],
    technologies: ['Flask', 'Python', 'JavaScript','Express.js' ,'MongoDB','Node.js','git', 'GitHub']
  },
  {
    id: '5',
    title: 'Java Developer (Internship)',
    company: 'Visual Labs Pvt. Ltd.',
    location: 'Mazgaon, Mumbai',
    duration: 'Dec 2023 - Jan 2024',
    responsibilities: [
      'Developed a two-way communication Java application using socket programming with a user-friendly interface.'
    ],
    achievements: [
      'Built a Java socket app with real-time messaging, improving communication speed by 35%.'
    ],
    technologies: ['Java', 'Socket Programming']
  }
];

export default function Experience() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 pt-24 pb-20">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Work Experience
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            My professional journey in AI/ML and software development
          </p>
        </AnimatedSection>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500 hidden md:block" />

            {experiences.map((exp, index) => (
              <AnimatedSection key={exp.id} delay={index * 200} className="mb-12">
                <div className="relative md:ml-20">
                  <div className="absolute -left-12 top-8 w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full hidden md:flex items-center justify-center">
                    <Briefcase size={16} className="text-white" />
                  </div>

                  <div className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all p-8 border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                      <div>
                        <h2 className="text-2xl font-bold mb-2 group-hover:text-blue-500 transition-colors">
                          {exp.title}
                        </h2>
                        <p className="text-xl text-gray-600 dark:text-gray-300 font-semibold mb-2">
                          {exp.company}
                        </p>
                        <div className="flex flex-wrap gap-4 text-gray-500 dark:text-gray-400">
                          <div className="flex items-center gap-2">
                            <MapPin size={16} />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar size={16} />
                            <span>{exp.duration}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-3">Key Responsibilities</h3>
                      <ul className="space-y-2">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                            <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h3 className="text-lg font-semibold mb-3">Key Achievements</h3>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i} className="flex items-start gap-3 text-gray-600 dark:text-gray-300">
                            <div className="w-2 h-2 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-3">Technologies Used</h3>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-full text-sm font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
