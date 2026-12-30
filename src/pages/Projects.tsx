import { useState } from 'react';
import { Github, ExternalLink, Filter } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import type { Project } from '../types';

const projects: Project[] = [
  {
    id: '1',
    title: 'AI-Powered Movie Recommendation System',
    description: 'This Movie Recommendation System allows users to enter the name of a movie and instantly displays that movie along with a list of similar or related movies. The system uses similarity matching to identify films with comparable genres, themes, or features, helping users quickly discover new movies they might enjoy.',
    image: 'https://miro.medium.com/v2/resize:fit:1400/0*BIJL7Ue0fMQqxd_d',
    tags: ['AI'],
    githubUrl: 'https://github.com/afshankhatri/MovieRecomender',
    liveUrl: 'https://github.com/afshankhatri/MovieRecomender',
    technologies: ['Python', 'TensorFlow', 'Flask', 'Redis', 'Docker']
  },
  {
    id: '2',
    title: 'Real-Time Chat Application',
    description: 'Developed a full-stack chat application with WebSocket support handling 1000+ concurrent users. Features include real-time messaging, file sharing, and end-to-end encryption.',
    image: 'https://img.announcekit.app/b7eb41a4d2befdf31538d746be76153f?w=1200&s=da09cff46049da8198a28e24be2e5032',
    tags: ['Software'],
    githubUrl: 'https://github.com/afshankhatri/ChatComm',
    liveUrl: 'https://github.com/afshankhatri/ChatComm',
    technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Redis']
  },
  {
    id: '3',
    title: 'Sentiment Analysis Tool',
    description: 'Created an NLP-based sentiment analyzer with 95% accuracy for YT video sentiment analysis. Uses ML model for understanding context and nuanced emotions in the Youtube video.',
    image: 'https://www.altexsoft.com/static/blog-post/2024/4/9f5946d6-d060-4aaa-b1c3-e64795227a1c.jpg',
    tags: ['ML'],
    githubUrl: 'https://github.com/afshankhatri/YT_sentiment_analysis',
    technologies: ['Python', 'PyTorch', 'BERT', 'FastAPI', 'PostgreSQL']
  },
  {
    id: '4',
    title: 'Face Mask Detector',
    description: 'Real-time object detection system achieving 92% accuracy using VGG16 architecture. Optimized for edge devices with low latency requirements.',
    image: 'https://www.invixium.com/wp-content/uploads/2021/04/Face-mask-detection-system.jpg',
    tags: ['ML'],
    githubUrl: 'https://github.com/afshankhatri/FaceMaskPredictor',
    liveUrl: 'https://github.com/afshankhatri/FaceMaskPredictor',
    technologies: ['Python', 'PyTorch', 'OpenCV', 'VGG16', 'FastAPI']
  },
  {
    id: '5',
    title: 'LegalEase',
    description: 'Full-stack legal work platform streamlining case management, document automation, and client communication for law firms.',
    image: 'https://www.lexzur.com/wp-content/uploads/2020/07/blog4-63-5.jpg',
    tags: ['Web Dev','ML'],
    githubUrl: 'https://github.com/afshankhatri/LegalEase',
    liveUrl: 'https://surl.li/gicafr',
    technologies: ['Flask', 'Django', 'MySQL','NLP','spaCy','Transformers']
  },
  {
    id: '6',
    title: 'Placement Portal',
    description: 'MERN stack placement portal ,enabling scalable and efficient management of student placements and company interactions.',
    image: 'https://surl.li/faztaw',
    tags: ['Software'],
    githubUrl: 'https://github.com/afshankhatri/...',
    technologies: ['MERN', 'Kubernetes','GitHub']
  },
  {
    id: '7',
    title: 'LC Generator',
    description: 'A web-based application that automates the creation of Living Certificate(LC) for alumini of the institute. It streamlines the process of generating and managing LCs, making it easier for alumni to obtain their certificates online.',
    image: 'https://surl.li/fdgdgp',
    tags: ['Software',],
    githubUrl: 'https://github.com/afshankhatri/LCportal',
    technologies: ['WebDev', 'Flask','GitHub','HTML','CSS','JS','MySQL']
  },
  {
    id: '8',
    title: 'AI-Powered Talking Avatar Generation',
    description: 'Implemented a text-to-speech–to-video generation pipeline integrating TTS, audio encoding, face detection, and GAN-based fusion, achieving natural mouth synchronization and realistic video synthesis.',
    image: 'https://www.reallusion.com/iclone/includes/images/lipsync-animation/lipsync-animation-cc-base-expression-data-2.jpg',
    tags: ['AI'],
    githubUrl: 'https://github.com/afshankhatri/LegalEase',
    liveUrl: 'https://drive.google.com/drive/folders/1UCw6kOOjpbvfDCUusdy6U-838hJrFFv9?usp=drive_link',
    technologies: ['Python', 'librosa', 'wav-2-lip','syncnet','Text-to-Speech','Models']
  },
  {
    id: '9',
    title: 'Face Generation',
    description: 'Developed a generative face synthesis model using VGG16 that learns from facial coordinates in the dataset to create entirely new, realistic face images, achieving high structural coherence and diversity without replicating existing faces.',
    image: 'https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/13631853/ai_face_generation.jpg?quality=90&strip=all&crop=0.027173913043484,0,99.945652173913,100',
    tags: ['AI' , 'ML'],
    githubUrl: 'https://github.com/afshankhatri/Face_generation',
    liveUrl: 'https://github.com/afshankhatri/Face_generation',
    technologies: ['Python','Models',"GANs",'Face Detection','Dlib','feature extraction','feature engineering' ,'data augmentation']
  }
];

const allTags = ['All', 'AI', 'ML', 'Web Dev', 'Software'];

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState('All');

  const filteredProjects = selectedTag === 'All'
    ? projects
    : projects.filter(project => project.tags.includes(selectedTag));

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 pt-24 pb-20">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Projects
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-8">
            Showcasing my work in AI/ML and software development
          </p>

          <div className="flex items-center justify-center gap-2 mb-4">
            <Filter size={20} className="text-gray-600 dark:text-gray-400" />
            <span className="text-gray-600 dark:text-gray-400 font-medium">Filter by:</span>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedTag === tag
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg scale-105'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:shadow-md hover:scale-105'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredProjects.map((project, index) => (
            <AnimatedSection key={project.id} delay={index * 100}>
              <div className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition-all overflow-hidden h-full flex flex-col">
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map(tag => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-blue-500/10 text-blue-500 dark:text-blue-400 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 flex-1">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map(tech => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs text-gray-700 dark:text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                      >
                        <Github size={18} />
                        <span className="text-sm font-medium">Code</span>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all"
                      >
                        <ExternalLink size={18} />
                        <span className="text-sm font-medium">Demo</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </div>
  );
}
