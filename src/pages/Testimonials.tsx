import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import type { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Aarav Mehta',
    role: 'Manager',
    company: 'Restaurant Chain Manager.',
    message: 'Absolutely impressed with the professionalism and attention to detail. The experience was smooth from start to finish.',
    avatar: '👨‍💻'
  },
  {
    id: '2',
    name: 'Rafe Shaikh',
    role: 'Cafe Owner',
    company: 'Essence Kitchen',
    message: 'One of the most talented engineers I\'ve worked with. Strong technical skills combined with excellent problem-solving abilities. A true asset to any person he works with.',
    avatar: '👨‍💻'
  },
  {
    id: '3',
    name: 'Tanvi Bansal',
    role: 'Artist',
    company: 'Self-Employed',
    message: 'Extremely satisfied. The expertise shows in the quality of the work delivered. Highly recommend for anyone seeking top-notch results.',
    avatar: '👩‍🔬'
  },
  {
    id: '4',
    name: 'Dawood Khan',
    role: 'Textile Company Owner',
    company: 'DKT Pvt. Ltd.',
    message: 'Exceptional knowledge of both ML and software engineering best practices. Clear communication, great results, and a wonderful experience overall.”.',
    avatar: '👨‍💼'
  },
  {
    id: '5',
    name: 'Mohan Patel',
    role: 'Data Science Manager',
    company: 'Analytics Pro',
    message: 'Impressed by their ability to handle end-to-end ML projects. From data preprocessing to model deployment, they demonstrate mastery at every stage. Highly recommend!',
    avatar: '👩‍🎓'
  },
  {
    id: '6',
    name: 'James Wilson',
    role: 'VP Engineering',
    company: 'StartupX',
    message: 'A rare combination of strong technical skills and business acumen. They understand not just how to build things, but why we\'re building them. Invaluable team member.',
    avatar: '👨‍⚖️'
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

function ExpandableText({ text, limit = 120 }) {
  const [expanded, setExpanded] = useState(false);

  if (text.length <= limit) return <p>{text}</p>;

  return (
    <p className="text-gray-700 dark:text-gray-300 text-sm">
      {expanded ? text : text.slice(0, limit) + "... "}
      <button
        onClick={() => setExpanded(!expanded)}
        className="text-blue-500 font-semibold ml-1 hover:underline"
      >
        {expanded ? "Read less" : "Read more"}
      </button>
    </p>
  );
}

  return (
    <div className="min-h-screen bg-gradient-to-brpt-24 pb-20">
      <div className="container mx-auto px-4">
        <AnimatedSection className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Testimonials
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            What people say about working with me
          </p>
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          <div className="relative min-h-[400px]">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`absolute inset-0 transition-all duration-500 ${
                  index === currentIndex
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-95 pointer-events-none'
                }`}
              >
                <AnimatedSection className="h-full">
                  <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl p-8 md:p-12">
                    <Quote size={48} className="text-blue-500 mb-6" />
                    <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-8 leading-relaxed italic">
                      "{testimonial.message}"
                    </p>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-3xl">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <h3 className="text-xl font-bold">{testimonial.name}</h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {testimonial.role}
                        </p>
                        <p className="text-blue-500 dark:text-blue-400 font-medium">
                          {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              </div>
            ))}
          </div>

          <div className="flex justify-center gap-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`transition-all ${
                  index === currentIndex
                    ? 'w-12 h-3 bg-gradient-to-r from-blue-500 to-purple-500'
                    : 'w-3 h-3 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500'
                } rounded-full`}
              />
            ))}
          </div>

          <div className="text-center mt-8">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="px-6 py-2 bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition-all"
            >
              {isAutoPlaying ? 'Pause Auto-scroll' : 'Resume Auto-scroll'}
            </button>
          </div>
        </div>

        <AnimatedSection delay={200} className="m-10">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 hover:shadow-xl hover:scale-105 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <ExpandableText text={testimonial.message} limit={120} />

              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
