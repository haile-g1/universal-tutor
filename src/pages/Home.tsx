import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, GraduationCap, Video, FileText, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center">
          <div className="lg:w-1/2 text-left z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block py-1 px-3 mb-4 text-xs font-semibold tracking-wider text-blue-700 uppercase bg-blue-100 rounded-full">
                University Tutoring Reimagined
              </span>
              <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Master Your Courses with <span className="text-blue-600">Confidence.</span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 max-w-lg">
                High-quality university-level support, from short notes to worked exercises. Get the grades you deserve.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/materials">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 h-14 text-lg">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/pricing">
                  <Button size="lg" variant="outline" className="border-slate-300 text-slate-700 px-8 h-14 text-lg">
                    View Pricing
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
          <div className="lg:w-1/2 mt-12 lg:mt-0 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white"
            >
              <img
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6f0666a2-f3db-4e77-8139-9ceedd2f5e69/hero-image-1b2e66a4-1780396522311.webp"
                alt="University students studying"
                className="w-full h-auto object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything You Need to Excel</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Access premium resources tailored for university students. No more struggling with complex topics alone.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: FileText, title: 'Short Notes', desc: 'Concise summaries of key concepts for quick revision.' },
              { icon: BookOpen, title: 'Worked Exercises', desc: 'Step-by-step solutions to practice problems.' },
              { icon: GraduationCap, title: 'Previous Exams', desc: 'Practice with real exams from previous years.' },
              { icon: Video, title: 'Video Lessons', desc: 'In-depth visual explanations of difficult topics.' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:border-blue-200 transition-all shadow-sm"
              >
                <div className="bg-blue-600 w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                  <feature.icon className="text-white h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Stats */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Students Helped', value: '10,000+' },
              { label: 'Study Materials', value: '5,000+' },
              { label: 'Courses Covered', value: '200+' },
              { label: 'Avg. Grade Increase', value: '15%' },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-4xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-blue-100 text-sm uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <GraduationCap className="h-8 w-8 text-blue-400" />
            <span className="text-2xl font-bold tracking-tight">UniTutor</span>
          </div>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">Empowering university students to reach their full potential through premium academic resources.</p>
          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
            <p>&copy; 2024 UniTutor. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact Us</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;