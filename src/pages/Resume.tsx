import { Download, Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';

export default function Resume() {
  // const handleDownload = () => {
  //   const resumeContent = document.getElementById('resume-content');
  //   if (!resumeContent) return;

  //   window.print();
  // };

  const handleDownload = () => {
    const pdfUrl = `${import.meta.env.BASE_URL}images/afshankhatri_AI.pdf`; // Path to your pre-saved PDF in public folder
    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'AfshanKhatri_Resume.pdf'; // File name when downloading
    link.click();
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-100 dark:from-gray-900 dark:to-gray-800 pt-24 pb-20">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Resume
          </h1>
          {/* <button
            onClick={handleDownload}
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all"
          >
            <Download size={20} />
            Download as PDF
          </button> */}
        </AnimatedSection>

        <div id="resume-content" className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 md:p-12">
          <div className="mb-8 pb-8 border-b-2 border-gray-200 dark:border-gray-700">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">Afshan Khatri</h1>
            <h2 className="text-2xl text-gray-600 dark:text-gray-300 mb-4">
              AI-ML Engineer & Software Developer
            </h2>
            <div className="flex flex-wrap gap-4 text-gray-600 dark:text-gray-400">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>mohdafshankhatri@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>+971585860196</span>
              </div> 
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Dubai, UAE</span>
              </div>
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

            </div>
          </div>

          <section className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">
              Professional Summary
            </h3>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              Passionate AI-ML Engineer and Software Developer with 1+ years of industry experience in
              building intelligent systems and scalable applications. Expertise in machine learning,
              deep learning, and full-stack development. Proven track record of delivering high-impact
              solutions using Python, TensorFlow, PyTorch, and modern web technologies. Strong problem-solving
              skills with a focus on innovation and continuous learning.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">Skills</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-semibold mb-2">Programming Languages</h4>
                <p className="text-gray-700 dark:text-gray-300">
                  Python, JavaScript, TypeScript, SQL, Java, C
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">AI/ML Frameworks</h4>
                <p className="text-gray-700 dark:text-gray-300">
                  TensorFlow, PyTorch, Scikit-learn, OpenCV, Hugging Face, SpaCy, nltk
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Web Technologies</h4>
                <p className="text-gray-700 dark:text-gray-300">
                  React, Node.js, Express, Next.js, Tailwind CSS, Three.js, GSAP, Framer Motion, Chakra UI, Blender
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Data Science</h4>
                <p className="text-gray-700 dark:text-gray-300">
                  Pandas, NumPy, Matplotlib, Seaborn, Jupyter
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Cloud & DevOps</h4>
                <p className="text-gray-700 dark:text-gray-300">
                  AWS, Docker, Kubernetes, CI/CD, Git, GitHub
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Databases</h4>
                <p className="text-gray-700 dark:text-gray-300">
                  MongoDB, MySQL, Sqlite, PostgreSQL
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">
              Work Experience
            </h3>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-xl font-semibold">Software Development Engineer (Intern)</h4>
                    <p className="text-gray-600 dark:text-gray-400">BarqLabs.</p>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400">Aug 2025 - Present</p>
                </div>
                <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                  <li>Optimized full-stack web platform, boosting load speed by ~45% and improving workflow efficiency across the app.</li>
                  <li>Revamped UI/UX, increasing user engagement and task completion rates by 30%+ through modern design patterns.</li>
                  <li>Currently leading development of a secure, scalable Cash Management System, handling end-to-end architecture.</li>
                </ul>
              </div>
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-xl font-semibold">SDE Intern</h4>
                    <p className="text-gray-600 dark:text-gray-400">Pioneer Foundations Pvt. Ltd.</p>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400">Dec 2024 - Mar 2025</p>
                </div>
                <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                  <li>Built a Flask app for CIDCO, improving survey workflow efficiency by 50%.</li>
                  <li>Boosted UX clarity by 35% with optimized Figma designs.</li>
                  <li>Enhanced MySQL performance by 40% through workflow and query optimization.</li>
                </ul>
              </div>
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-xl font-semibold">Python Development Intern</h4>
                    <p className="text-gray-600 dark:text-gray-400">Visual Labs Pvt. Ltd.</p>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400">Jun 2024 - Aug 2024</p>
                </div>
                <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                  <li>Built a Flask app for CIDCO, improving survey workflow efficiency by 50%.</li>
                  <li>Boosted UX clarity by 35% with optimized Figma designs.</li>
                  <li>Enhanced MySQL performance by 40% through workflow and query optimization.</li>
                </ul>
              </div>
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-xl font-semibold">JAVA Development Intern</h4>
                    <p className="text-gray-600 dark:text-gray-400">Visual Labs Pvt. Ltd.</p>
                  </div>
                  <p className="text-gray-500 dark:text-gray-400">Dec 2023 - Jan 2024</p>
                </div>
                <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
                  <li>Built a Flask app for CIDCO, improving survey workflow efficiency by 50%.</li>
                  <li>Boosted UX clarity by 35% with optimized Figma designs.</li>
                  <li>Enhanced MySQL performance by 40% through workflow and query optimization.</li>
                </ul>
              </div>
            </div>
          </section>

          {/* <section className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">
              Featured Projects
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-semibold">AI-Powered Recommendation System</h4>
                <p className="text-gray-700 dark:text-gray-300 mb-1">
                  Built a collaborative filtering recommendation engine using deep learning,
                  improving user engagement by 35%
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Technologies: Python, TensorFlow, Flask, Redis
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold">Real-Time Chat Application</h4>
                <p className="text-gray-700 dark:text-gray-300 mb-1">
                  Developed a full-stack chat app with WebSocket support handling 1000+ concurrent users
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Technologies: React, Node.js, Socket.io, MongoDB
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold">Sentiment Analysis Tool</h4>
                <p className="text-gray-700 dark:text-gray-300 mb-1">
                  Created NLP-based sentiment analyzer with 89% accuracy for social media monitoring
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Technologies: Python, PyTorch, BERT, FastAPI
                </p>
              </div>
            </div>
          </section> */}

          {/* <section className="mb-8">
            <div className="flex items-center gap-3">
              <h3 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                Projects
              </h3>

              <a 
                href="/projects"   // change to GitHub link if needed
                className="group cursor-pointer"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-7 h-7 text-blue-600 dark:text-blue-400 transition-transform duration-300 group-hover:scale-110 group-hover:text-purple-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 19V6a2 2 0 114 0v7m0 0a2 2 0 114 0v2m0-2a2 2 0 114 0v2m0-2a2 2 0 114 0v4m0 0H6" />
                </svg>
              </a>
            </div>
          </section> */}



          <section className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">Education</h3>
            <div>
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="text-xl font-semibold">Bachelor of Engineering in Computer Science & AI-ML</h4>
                  <p className="text-gray-600 dark:text-gray-400">M. H. Saboo Siddik College of Engineering</p>
                </div>
                <p className="text-gray-500 dark:text-gray-400">2022 - 2026</p>
              </div>
              <p className="text-gray-700 dark:text-gray-300">
                Specialization in Artificial Intelligence and Machine Learning
              </p>
              <p className="text-gray-700 dark:text-gray-300">GPA: 8.0/10.0</p>
            </div>
          </section>

          <section className="mb-8">
            <h3 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">
              Certifications
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>• AWS Certified Machine Learning - Specialty</li>
              <li>• Oracle Cloud Infrastructure AI Foundations</li>
              <li>• Google Cloud Professional</li>
            </ul>
          </section>

          <section>
            <h3 className="text-2xl font-bold mb-4 text-blue-600 dark:text-blue-400">
              Achievements
            </h3>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li>• Winner of Various National Level Hackathons</li>
              <li>• Smart India Hackathon 23 & 2024 Finalist</li>
            </ul>
          </section>
        </div>

        <AnimatedSection className="text-center mb-8">
          <button
            onClick={handleDownload}
            className="inline-flex items-center gap-2 m-10 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all"
          >
            <Download size={20} />
            Download as PDF
          </button>
        </AnimatedSection>

      </div>

      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #resume-content, #resume-content * {
            visibility: visible;
          }
          #resume-content {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            box-shadow: none;
          }
        }
      `}</style>
    </div>
  );
}
