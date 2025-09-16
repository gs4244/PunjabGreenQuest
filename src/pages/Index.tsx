import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import AnimatedCounter from "../components/AnimatedCounter";
import { useState } from "react";

// Type definitions
interface District {
  id: number;
  name: string;
  x: number;
  y: number;
  schools: number;
  students: number;
  co2Saved: number;
}

interface GradeLevel {
  id: string;
  title: string;
  grades: string;
  description: string;
  icon: string;
  color: string;
  difficulty: string;
  topics: string[];
}

// Punjab Map Component
const PunjabMap = () => {
  const [selectedDistrict, setSelectedDistrict] = useState<District | null>(null);
  const [isReading, setIsReading] = useState<boolean>(false);

  const districts: District[] = [
    { id: 1, name: "Amritsar", x: 25, y: 15, schools: 45, students: 12500, co2Saved: 890 },
    { id: 2, name: "Ludhiana", x: 40, y: 45, schools: 67, students: 18700, co2Saved: 1340 },
    { id: 3, name: "Jalandhar", x: 50, y: 35, schools: 52, students: 14200, co2Saved: 1120 },
    { id: 4, name: "Patiala", x: 60, y: 60, schools: 38, students: 9800, co2Saved: 750 },
    { id: 5, name: "Bathinda", x: 70, y: 75, schools: 29, students: 7600, co2Saved: 580 },
    { id: 6, name: "Mohali", x: 45, y: 55, schools: 41, students: 11300, co2Saved: 920 },
    { id: 7, name: "Ferozepur", x: 15, y: 70, schools: 33, students: 8400, co2Saved: 640 },
    { id: 8, name: "Gurdaspur", x: 20, y: 5, schools: 27, students: 6900, co2Saved: 520 }
  ];

  const readAloud = (text: string): void => {
    if ('speechSynthesis' in window) {
      setIsReading(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.onend = () => setIsReading(false);
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-green-100 to-emerald-200 rounded-3xl overflow-hidden border-4 border-emerald-300">
      {/* Punjab State Outline */}
      <svg viewBox="0 0 400 300" className="absolute inset-0 w-full h-full opacity-20">
        <path
          d="M50 50 L350 50 L350 80 L320 100 L300 150 L280 200 L200 250 L100 240 L80 200 L60 150 L50 100 Z"
          fill="currentColor"
          className="text-emerald-600"
          stroke="#059669"
          strokeWidth="2"
        />
      </svg>

      {/* Header */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
        <h3 className="text-2xl font-bold text-emerald-800">🗺️ Punjab Schools Network</h3>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => readAloud("Punjab Green Quest has schools across all major districts of Punjab, working together to make our state more environmentally friendly.")}
          disabled={isReading}
          className={`px-4 py-2 rounded-full text-white font-bold ${
            isReading ? 'bg-orange-500' : 'bg-emerald-600 hover:bg-emerald-700'
          }`}
        >
          {isReading ? '🔊 Reading...' : '🔊 Read Aloud'}
        </motion.button>
      </div>

      {/* District Pins */}
      {districts.map((district) => (
        <motion.div
          key={district.id}
          className="absolute cursor-pointer"
          style={{ left: `${district.x}%`, top: `${district.y}%` }}
          whileHover={{ scale: 1.3 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setSelectedDistrict(district)}
        >
          <motion.div
            className="w-4 h-4 bg-emerald-500 rounded-full shadow-lg border-2 border-white relative"
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(16, 185, 129, 0.7)",
                "0 0 0 10px rgba(16, 185, 129, 0)",
                "0 0 0 0 rgba(16, 185, 129, 0)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, delay: district.id * 0.2 }}
          >
            <span className="absolute -top-8 -left-4 text-xs font-bold text-emerald-700 whitespace-nowrap">
              {district.name}
            </span>
          </motion.div>
        </motion.div>
      ))}

      {/* District Info Popup */}
      {selectedDistrict && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className="absolute bottom-4 left-4 right-4 bg-white rounded-2xl p-4 shadow-2xl border-2 border-emerald-300"
        >
          <div className="flex justify-between items-start mb-2">
            <h4 className="text-lg font-bold text-emerald-800">{selectedDistrict.name} District</h4>
            <button
              onClick={() => setSelectedDistrict(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">{selectedDistrict.schools}</p>
              <p className="text-xs text-gray-600">Schools</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">{selectedDistrict.students.toLocaleString()}</p>
              <p className="text-xs text-gray-600">Students</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-orange-600">{selectedDistrict.co2Saved}</p>
              <p className="text-xs text-gray-600">kg CO₂ Saved</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

// Grade Level Selection Component
const GradeLevelSelector = ({ onSelect }: { onSelect: (level: GradeLevel) => void }) => {
  const [selectedLevel, setSelectedLevel] = useState<GradeLevel | null>(null);
  const [isReading, setIsReading] = useState<boolean>(false);

  const gradeLevels: GradeLevel[] = [
    {
      id: 'primary',
      title: 'Primary Level',
      grades: 'Grades 1-4',
      description: 'Fun and simple environmental activities for young learners',
      icon: '🌱',
      color: 'from-green-400 to-emerald-500',
      difficulty: 'Easy',
      topics: ['Basic recycling', 'Saving water', 'Planting seeds', 'Clean air']
    },
    {
      id: 'secondary',
      title: 'Secondary Level',
      grades: 'Grades 5-9',
      description: 'Engaging projects and challenges for growing minds',
      icon: '🌿',
      color: 'from-teal-400 to-cyan-500',
      difficulty: 'Medium',
      topics: ['Climate change basics', 'Renewable energy', 'Waste management', 'Biodiversity']
    },
    {
      id: 'highschool',
      title: 'High School Level',
      grades: 'Grades 10-12',
      description: 'Advanced environmental science and real-world applications',
      icon: '🌳',
      color: 'from-blue-400 to-indigo-500',
      difficulty: 'Advanced',
      topics: ['Carbon footprint', 'Sustainable development', 'Environmental policy', 'Green technology']
    },
    {
      id: 'college',
      title: 'College Level',
      grades: 'Undergraduate',
      description: 'Research-based learning and community impact projects',
      icon: '🎓',
      color: 'from-purple-400 to-pink-500',
      difficulty: 'Expert',
      topics: ['Environmental research', 'Policy analysis', 'Sustainability metrics', 'Climate modeling']
    },
    {
      id: 'postgrad',
      title: 'Post-Graduate Level',
      grades: 'Masters & PhD',
      description: 'Advanced research and environmental leadership programs',
      icon: '🔬',
      color: 'from-indigo-500 to-purple-600',
      difficulty: 'Research',
      topics: ['Advanced research', 'Policy development', 'Environmental leadership', 'Innovation projects']
    }
  ];

  const readAloud = (text: string): void => {
    if ('speechSynthesis' in window) {
      setIsReading(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.onend = () => setIsReading(false);
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-cyan-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent mb-4">
            📚 Choose Your Learning Level
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-6">
            Personalized environmental education designed for every grade and skill level
          </p>
          <div className="flex justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => readAloud("Choose your learning level to get started with personalized environmental education designed for your grade and skill level.")}
              disabled={isReading}
              className={`px-6 py-3 rounded-full font-bold ${
                isReading ? 'bg-orange-500 text-white' : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              {isReading ? '🔊 Reading...' : '🔊 Read Aloud'}
            </motion.button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {gradeLevels.map((level, index) => (
            <motion.div
              key={level.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              onClick={() => {
                setSelectedLevel(level);
                onSelect(level);
              }}
              className={`bg-gradient-to-br ${level.color} rounded-3xl p-6 text-white cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-300 transform-gpu`}
            >
              <div className="text-center">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ duration: 3, repeat: Infinity, delay: index * 0.5 }}
                  className="text-5xl mb-4"
                >
                  {level.icon}
                </motion.div>
                
                <h3 className="text-xl font-bold mb-2">{level.title}</h3>
                <p className="text-sm opacity-90 mb-3">{level.grades}</p>
                <p className="text-xs opacity-80 mb-4">{level.description}</p>
                
                <div className="bg-white/20 rounded-xl p-3 mb-4">
                  <p className="text-xs font-semibold mb-2">📖 Topics Include:</p>
                  <div className="flex flex-wrap gap-1">
                    {level.topics.slice(0, 2).map((topic, i) => (
                      <span key={i} className="text-xs bg-white/30 rounded-full px-2 py-1">
                        {topic}
                      </span>
                    ))}
                    <span className="text-xs opacity-70">+{level.topics.length - 2} more</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-full py-2 font-bold text-sm hover:bg-white/30 transition-all"
                >
                  Start Learning 🚀
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {selectedLevel && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 text-center"
          >
            <div className="bg-white rounded-3xl p-8 shadow-2xl border-4 border-emerald-200 max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold text-emerald-700 mb-4">
                🎉 Welcome to {selectedLevel.title}!
              </h3>
              <p className="text-gray-600 mb-6">
                Get ready to explore {selectedLevel.topics.join(', ')} and much more!
              </p>
              <div className="flex gap-4 justify-center">
                <Link to="/dashboard">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="px-8 py-3 bg-emerald-600 text-white rounded-full font-bold hover:bg-emerald-700"
                  >
                    🏠 Go to Dashboard
                  </motion.button>
                </Link>
                <Link to="/challenges">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    className="px-8 py-3 bg-cyan-600 text-white rounded-full font-bold hover:bg-cyan-700"
                  >
                    🎯 View Challenges
                  </motion.button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default function Index() {
  const [clickedTrees, setClickedTrees] = useState<number[]>([]);
  const [selectedGradeLevel, setSelectedGradeLevel] = useState<GradeLevel | null>(null);
  const [isReading, setIsReading] = useState<boolean>(false);

  const handleTreeClick = (treeId: number): void => {
    if (!clickedTrees.includes(treeId)) {
      setClickedTrees([...clickedTrees, treeId]);
    }
  };

  const readAloud = (text: string): void => {
    if ('speechSynthesis' in window) {
      setIsReading(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      utterance.onend = () => setIsReading(false);
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <Layout>
      {/* Enhanced Hero Section with Environmental Colors */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-400 via-teal-500 via-cyan-500 via-blue-500 to-green-400">
        {/* Animated Background Circles */}
        <div className="absolute inset-0">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-20"
              style={{
                background: `linear-gradient(45deg, hsl(${120 + i * 30}, 70%, 60%), hsl(${180 + i * 30}, 70%, 60%))`,
                width: `${200 + i * 100}px`,
                height: `${200 + i * 100}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                x: [0, 30, -30, 0],
                y: [0, -30, 30, 0],
                scale: [1, 1.1, 0.9, 1],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <motion.h1 
              className="text-6xl md:text-8xl font-bold mb-6"
              style={{ color: 'white' }}
              animate={{
                textShadow: [
                  "0 0 20px rgba(16, 185, 129, 0.8)",
                  "0 0 40px rgba(34, 211, 238, 0.8)",
                  "0 0 60px rgba(59, 130, 246, 0.8)",
                  "0 0 40px rgba(16, 185, 129, 0.8)",
                  "0 0 20px rgba(34, 211, 238, 0.8)",
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              Punjab
              <span className="bg-gradient-to-r from-cyan-300 via-teal-300 to-emerald-300 bg-clip-text text-transparent">
                GreenQuest
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto font-semibold"
              style={{ color: 'white' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              🌟 Join the ultimate environmental education experience! Learn, compete, and make Punjab greener! 🎮
            </motion.p>

            {/* Voice Controls */}
            <div className="flex justify-center gap-4 mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => readAloud("Welcome to Punjab Green Quest! Join the ultimate environmental education experience where you can learn, compete, and help make Punjab greener through fun challenges and quizzes designed for your grade level.")}
                disabled={isReading}
                className={`px-6 py-3 rounded-full font-bold border-2 border-white/50 ${
                  isReading 
                    ? 'bg-orange-500 text-white' 
                    : 'bg-white/20 text-white hover:bg-white/30'
                } backdrop-blur-sm transition-all`}
              >
                {isReading ? '🔊 Reading...' : '🔊 Read Aloud'}
              </motion.button>
            </div>
          </motion.div>

          {/* Enhanced Interactive Trees */}
          <div className="flex justify-center space-x-8 mb-12">
            {[1, 2, 3].map((treeId) => (
              <motion.div
                key={treeId}
                className="cursor-pointer text-6xl"
                whileHover={{ scale: 1.3, rotate: 10 }}
                whileTap={{ scale: 0.8 }}
                animate={clickedTrees.includes(treeId) ? { 
                  scale: [1, 1.8, 1],
                  rotate: [0, 360, 0],
                  filter: [
                    "hue-rotate(0deg)",
                    "hue-rotate(180deg)",
                    "hue-rotate(360deg)"
                  ]
                } : {}}
                transition={{ duration: 0.8 }}
                onClick={() => handleTreeClick(treeId)}
                style={{
                  filter: clickedTrees.includes(treeId) 
                    ? "drop-shadow(0 0 20px #00ff00)" 
                    : "drop-shadow(0 0 10px rgba(255,255,255,0.5))"
                }}
              >
                🌳
              </motion.div>
            ))}
          </div>

          {/* Enhanced Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <Link to="/auth">
              <motion.button
                whileHover={{ 
                  scale: 1.1, 
                  boxShadow: "0 20px 40px rgba(16, 185, 129, 0.4)",
                  background: "linear-gradient(45deg, #10b981, #06b6d4, #3b82f6)"
                }}
                whileTap={{ scale: 0.9 }}
                className="px-10 py-5 bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 text-white font-bold text-xl rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 border-4 border-white/30"
                animate={{
                  boxShadow: [
                    "0 0 0 0 rgba(16, 185, 129, 0.7)",
                    "0 0 0 30px rgba(16, 185, 129, 0)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🚀 Start Your Epic Quest!
              </motion.button>
            </Link>
            
            <Link to="/challenges">
              <motion.button
                whileHover={{ 
                  scale: 1.1,
                  background: "linear-gradient(45deg, #06b6d4, #3b82f6, #1d4ed8)"
                }}
                whileTap={{ scale: 0.9 }}
                className="px-10 py-5 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 text-white font-bold text-xl rounded-full border-4 border-white/50 shadow-2xl transition-all duration-300"
              >
                🎯 Explore Challenges
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Enhanced Floating Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-4xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                color: `hsl(${120 + Math.random() * 60}, 70%, 60%)`
              }}
              animate={{
                y: [0, -100, 0],
                x: [0, Math.random() * 50 - 25, 0],
                opacity: [0.3, 0.8, 0.3],
                rotate: [0, 360],
                scale: [0.5, 1.2, 0.5]
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            >
              {['💧', '🌱', '♻️', '🌟', '⚡', '🌍', '💎'][i % 7]}
            </motion.div>
          ))}
        </div>
      </section>

      {/* Grade Level Selection Section */}
      <GradeLevelSelector onSelect={setSelectedGradeLevel} />

      {/* Enhanced Impact Stats Section */}
      <section className="py-20 bg-gradient-to-r from-green-100 via-teal-100 to-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-blue-600 bg-clip-text text-transparent mb-4">
              🌍 Our Amazing Environmental Impact! 
            </h2>
            <p className="text-2xl text-gray-700 font-semibold">Real-time stats from our incredible community 🎉</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { label: "CO₂ Saved", value: 15420, suffix: "kg", icon: "🌱", color: "green", gradient: "from-emerald-400 to-green-600" },
              { label: "Students Engaged", value: 8750, suffix: "+", icon: "👥", color: "blue", gradient: "from-blue-400 to-cyan-600" },
              { label: "Challenges Completed", value: 12340, suffix: "", icon: "🎯", color: "teal", gradient: "from-teal-400 to-emerald-600" },
              { label: "Trees Planted", value: 2890, suffix: "", icon: "🌳", color: "green", gradient: "from-green-400 to-emerald-600" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
                whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ 
                  scale: 1.1, 
                  rotateY: 10,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.2)"
                }}
                className={`bg-gradient-to-br ${stat.gradient} rounded-3xl p-8 shadow-2xl border-4 border-white/30 text-center transform-gpu`}
              >
                <motion.div 
                  className="text-6xl mb-4"
                  animate={{ 
                    scale: [1, 1.2, 1],
                    rotate: [0, 10, -10, 0]
                  }}
                  transition={{ 
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.5
                  }}
                >
                  {stat.icon}
                </motion.div>
                <div className="text-5xl font-bold mb-2 text-white">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-white font-bold text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Punjab Map Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-50 via-teal-50 to-emerald-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-4">
              🗺️ Punjab Green Network 
            </h2>
            <p className="text-xl text-gray-700 font-semibold">Discover participating schools across all districts of Punjab ✨</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative max-w-4xl mx-auto"
          >
            <PunjabMap />
          </motion.div>
        </div>
      </section>

      {/* Enhanced Call to Action */}
      <section className="py-20 bg-gradient-to-r from-emerald-500 via-teal-500 via-cyan-500 via-blue-500 to-green-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.h2 
              className="text-6xl font-bold text-white mb-6"
              animate={{
                textShadow: [
                  "0 0 20px rgba(255,255,255,0.8)",
                  "0 0 40px rgba(255,255,255,1)",
                  "0 0 20px rgba(255,255,255,0.8)",
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🌟 Ready to Make a HUGE Difference? 🌟
            </motion.h2>
            <p className="text-2xl text-white/95 mb-8 font-semibold">
              Join thousands of students already making Punjab greener, one amazing challenge at a time! 🚀
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth">
                <motion.button
                  whileHover={{ 
                    scale: 1.15,
                    boxShadow: "0 30px 60px rgba(255,255,255,0.3)",
                    background: "linear-gradient(45deg, #10b981, #06b6d4, #3b82f6, #059669)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="px-16 py-6 bg-white text-emerald-600 font-bold text-2xl rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 border-4 border-cyan-300"
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(255,255,255,0.7)",
                      "0 0 0 40px rgba(255,255,255,0)",
                    ],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🎊 Join the Epic Quest Now! 🎊
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => readAloud("Ready to make a huge difference? Join thousands of students already making Punjab greener, one amazing challenge at a time!")}
                disabled={isReading}
                className={`px-8 py-4 rounded-full font-bold border-2 border-white/50 ${
                  isReading 
                    ? 'bg-orange-500 text-white' 
                    : 'bg-white/20 text-white hover:bg-white/30'
                } backdrop-blur-sm transition-all`}
              >
                {isReading ? '🔊 Reading...' : '🔊 Listen'}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}