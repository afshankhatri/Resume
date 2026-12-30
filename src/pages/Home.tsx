import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, ArrowRight, Download,Dumbbell,Briefcase ,FolderCheck ,Keyboard} from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { Code, Brain, Rocket, Heart, Coffee, Music } from 'lucide-react';
import Testimonials from '../pages/Testimonials';



interface HomeProps {
  onNavigate: (page: string) => void;
}

const techStack = [
  'JavaScript', 'TypeScript', 'React', 'Node.js','Next.js','java',
  'Python','TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy','keras','Django','Flask','matplotlib',
  'Docker','Kubernetes','NLP', 'AWS', 'Git', 'MongoDB', 'PostgreSQL'
];

// for image carousel

const AutoImageCarousel = ({ images, interval = 5000 }) => {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const id = setInterval(() => {
      // fade out
      setFade(false);

      setTimeout(() => {
        // update image
        setIndex((prev) => (prev + 1) % images.length);
        // fade in
        setFade(true);
      }, 300); // fade duration
    }, interval);

    return () => clearInterval(id);
  }, [images.length, interval]);

  return (
    <img
      src={images[index]}
      alt="profile"
      className={`w-full h-full object-cover rounded-2xl transition-opacity duration-300 ${
        fade ? "opacity-100" : "opacity-0"
      }`}
    />
  );
};


// text carousel next to image 

const introLines = [
  // "Hi, I am Afshan.",
  // "Hi! I’m Afshan, glad to connect.",
  // "Hey there! I’m Afshan.",
  // "I’m Afshan. I help bring visions to life.",
  "Salam! I’m Afshan, welcome.",
  "Salam! I’m Afshan, welcome.",
  "السلام! أنا أفشان، مرحباً.",
  "السلام! أنا أفشان، مرحباً.",
  "السلام! أنا أفشان، مرحباً.",
  "سلام! میں افشاں ہوں، خوش آمدید۔",
  "सलाम! मैं अफ़शान हूँ।",
  "サラーム、私はアフシャンです。",
  "Салам, я Афшан.",
  "萨拉姆，我是阿夫珊。",
  "¡Salam, soy Afshan!",
  "Salam, ich bin Afshan."
];

const roles = [
  "A Developer",
  "A Creator",
  "A Designer",
  "An Engineer",
  "A Problem Solver",
  "A Player",
  "A Learner",
  "A Thinker",
  "A Coder",
  "An Innovator",
  "A Builder",
  "A Dreamer",
  "A Tech Enthusiast",
  "A Visionary",
  "An AI/ML Specialist",
  "An Entrepreneur"

];



const TextRotator = ({ items, interval = 5000 }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % items.length);
    }, interval);

    return () => clearInterval(id);
  }, [items.length, interval]);

  return (
    <div className="relative h-10 overflow-hidden">
      {items.map((text, i) => (
        <span
          key={i}
          className={`absolute left-0 top-0 w-full transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          {text}
        </span>
      ))}
    </div>
  );
}

const nums = [
    { icon: FolderCheck , title: '50+', description: 'Projects Completed' },
    { icon: Briefcase, title: '1+', description: 'Years Of Experience' },
    { icon: Keyboard, title: '50+ WPM', description: 'Typing Speed' }
  ];
const hobbies = [
    { icon: Code, name: 'Competitive Programming' },
  { icon: Briefcase, name: 'Business Focused' },
    { icon: Dumbbell, name: 'Fitness Freak' },
    { icon: Heart, name: 'Open Source Contributor' }
  ];

const skills = [
    { icon: Brain, title: 'AI & Machine Learning', description: 'Deep learning, NLP, Computer Vision' },
    { icon: Code, title: 'Software Engineering', description: 'Full-stack development, System design' },
    { icon: Rocket, title: 'Innovation', description: 'Building scalable, cutting-edge solutions' }
  ];




export default function Home({ onNavigate }: HomeProps) {
  const [currentTechIndex, setCurrentTechIndex] = useState(0);

  useEffect(() => { 
    const interval = setInterval(() => {
      setCurrentTechIndex((prev) => (prev + 1) % techStack.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="relative container mx-auto px-4 pt-32 pb-20">
        <AnimatedSection className="text-center max-w-4xl mx-auto">
          <div className="inline-block mb-4 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full">
            <span className="text-blue-500 dark:text-blue-400 font-medium">
              AI-ML Engineer & Software Developer
            </span>
          </div>

          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Turning ideas into intelligent solutions
          </p><br />

          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-20">
                    <AnimatedSection delay={100}>
                      <div className="relative">
                        <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 p-1">
                          <div className="w-full h-full rounded-2xl bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
                            <AutoImageCarousel 
                              images={[
                                `${import.meta.env.BASE_URL}images/afshanCaricature.png`,
                                `${import.meta.env.BASE_URL}images/afshanCaricatureful.png`
                                // "/images/einstine.png"
                              ]}
                            />
                          </div>
                        </div>
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl" />
                        <div className="absolute -top-6 -left-6 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl" />
                      </div>
                    </AnimatedSection>
          
                    <AnimatedSection delay={200}>
                      <h2 className="text-3xl font-bold mb-6">
                        <TextRotator items={introLines} interval={5000} />
                      </h2>

                      <p className="text-3xl text-purple-500 mt-4 font-semibold">
                        <TextRotator items={roles} interval={2000} />
                      </p>
                    </AnimatedSection>
            </div>


{/* contact and resume */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => onNavigate('Resume')}
              className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2"
            >
              View Resume
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('Contact')}
              className="px-8 py-4 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 rounded-lg font-semibold hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-xl hover:scale-105 transition-all"
            >
              Contact Me
            </button>
          </div>

          <div className="flex justify-center gap-4 m-10">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl hover:scale-110 transition-all"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl hover:scale-110 transition-all"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:contact@example.com"
              className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl hover:scale-110 transition-all"
            >
              <Mail size={24} />
            </a>
          </div>

          {/* <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Passionate about creating intelligent systems and scalable software solutions.
          </p>
          <h1>
            1+ years of industry experience
          </h1>   
          <p>
            in AI/ML and full-stack development.
          </p>  */}
          

          {/* <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Building Intelligence,
            <br />
            One Algorithm at a Time
            <br />
            <br />
          </h1> */}

        <AnimatedSection delay={300} className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">What I Do</h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.title}
                  className="group p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 mb-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{skill.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{skill.description}</p>
                </div>
              );
            })}
          </div>
        </AnimatedSection>

        {/* <AnimatedSection delay={300} className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">What I Do</h2> 
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {nums.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={skill.title}
                  className="group p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="w-16 h-16 mb-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform">
                    <Icon size={32} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{skill.title}</h3>
                  <p className="text-gray-600 dark:text-gray-300">{skill.description}</p>
                </div>
              );
            })}
          </div>
        </AnimatedSection> */}

        <AnimatedSection delay={400}>
          <h2 className="text-4xl font-bold text-center mb-12">Personality & Interests</h2>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {hobbies.map((hobby) => {
                const Icon = hobby.icon;
                return (
                  <div
                    key={hobby.name}
                    className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-lg hover:scale-105 transition-all text-center"
                  >
                    <Icon size={32} className="mx-auto mb-3 text-blue-500" />
                    <p className="font-medium">{hobby.name}</p>
                  </div>
                );
              })}
            </div>
            <div className="p-8 m-10 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Soft Skills</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  'Problem Solving',
                  'Team Collaboration',
                  'Critical Thinking',
                  'Communication',
                  'Adaptability',
                  'Time Management',
                  'Leadership',
                  'Continuous Learning'
                ].map((skill) => (
                  <div key={skill} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
                    <span className="font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

 

        <Testimonials />





          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button
              onClick={() => onNavigate('Resume')}
              className="group px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all flex items-center gap-2"
            >
              View Resume
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('Contact')}
              className="px-8 py-4 bg-white dark:bg-gray-800 border-2 border-gray-300 dark:border-gray-700 rounded-lg font-semibold hover:border-blue-500 dark:hover:border-blue-400 hover:shadow-xl hover:scale-105 transition-all"
            >
              Contact Me
            </button>
          </div>

          <div className="flex justify-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl hover:scale-110 transition-all"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl hover:scale-110 transition-all"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:mohdafshankhatri@gmail.com"
              className="p-3 rounded-full bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl hover:scale-110 transition-all"
            >
              <Mail size={24} />
            </a>
          </div>
        </AnimatedSection>

        {/* <AnimatedSection delay={200} className="mt-32">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Tech Stack
          </h2>
          <div className="relative h-32 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center justify-center">
              {techStack.map((tech, index) => (
                <div
                  key={tech}
                  className={`absolute transition-all duration-500 ${
                    index === currentTechIndex
                      ? 'opacity-100 scale-100'
                      : 'opacity-0 scale-75'
                  }`}
                >
                  <div className="px-8 py-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-xl backdrop-blur-sm">
                    <span className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                      {tech}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-4 mt-16">
            {techStack.map((tech) => (
              <div
                key={tech}
                className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg hover:scale-105 transition-all text-center"
              >
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {tech}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSection> */}

        <AnimatedSection delay={400} className="mt-32 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Collaborate?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Let's build something amazing together
          </p>
          <button
            onClick={() => onNavigate('Projects')}
            className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all"
          >
            View My Work
          </button>
        </AnimatedSection>
      </div>
    </div>
  );
}
