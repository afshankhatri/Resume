import { Code, Brain, Rocket, Heart, Coffee, Music } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

export default function About() {
  const skills = [
    { icon: Brain, title: 'AI & Machine Learning', description: 'Deep learning, NLP, Computer Vision' },
    { icon: Code, title: 'Software Engineering', description: 'Full-stack development, System design' },
    { icon: Rocket, title: 'Innovation', description: 'Building scalable, cutting-edge solutions' }
  ];

  const hobbies = [
    { icon: Code, name: 'Competitive Programming' },
    { icon: Coffee, name: 'Coffee Enthusiast' },
    { icon: Music, name: 'Music Lover' },
    { icon: Heart, name: 'Open Source Contributor' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 pt-24 pb-20">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            About Me
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Turning ideas into intelligent solutions
          </p>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mb-20">
          <AnimatedSection delay={100}>
            <div className="relative">
              <div className="w-full aspect-square rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 p-1">
                <div className="w-full h-full rounded-2xl bg-gray-200 dark:bg-gray-800 flex items-center justify-center">
                  <div className="text-8xl">👨‍💻</div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-500/20 rounded-full blur-2xl" />
              <div className="absolute -top-6 -left-6 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl" />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={200}>
            <h2 className="text-3xl font-bold mb-6">Hello! I'm an AI-ML Engineer</h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p className="text-lg">
                I'm a passionate AI-ML engineering student and software developer with over a year of
                industry experience. My journey in technology is driven by an insatiable curiosity
                about artificial intelligence and its potential to transform the world.
              </p>
              <p className="text-lg">
                I specialize in building intelligent systems that solve real-world problems. From
                developing machine learning models to creating scalable software architectures, I love
                every aspect of bringing ideas to life through code.
              </p>
              <p className="text-lg">
                My approach combines technical excellence with creative problem-solving. I believe in
                writing clean, maintainable code and staying up-to-date with the latest technologies
                and best practices in AI/ML and software engineering.
              </p>
              <p className="text-lg">
                When I'm not coding, you'll find me exploring new ML research papers, contributing to
                open-source projects, or mentoring aspiring developers.
              </p>
            </div>
          </AnimatedSection>
        </div>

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
            <div className="p-8 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl">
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
      </div>
    </div>
  );
}
