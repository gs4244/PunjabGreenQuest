import { motion } from "framer-motion";
import Layout from "../components/Layout";
import { useState } from "react";

interface Challenge {
  id: number;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Expert";
  points: number;
  timeLimit: string;
  category: string;
  icon: string;
  participants: number;
  completed: boolean;
  gradient: string;
  hoverGradient: string;
}

export default function Challenges() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null);

  const categories = [
    { name: "All", icon: "🌍", gradient: "from-emerald-400 to-teal-500" },
    { name: "Water", icon: "💧", gradient: "from-blue-400 to-cyan-500" },
    { name: "Waste", icon: "♻️", gradient: "from-green-400 to-emerald-500" },
    { name: "Energy", icon: "⚡", gradient: "from-yellow-400 to-green-500" },
    { name: "Transport", icon: "🚲", gradient: "from-teal-400 to-blue-500" },
    { name: "Biodiversity", icon: "🦋", gradient: "from-cyan-400 to-emerald-500" }
  ];

  const challenges: Challenge[] = [
    {
      id: 1,
      title: "Water Conservation Hero",
      description: "Reduce your daily water usage by 20% and document your methods with photos and videos",
      difficulty: "Beginner",
      points: 150,
      timeLimit: "7 days",
      category: "Water",
      icon: "💧",
      participants: 234,
      completed: false,
      gradient: "from-blue-400 to-cyan-600",
      hoverGradient: "from-blue-500 to-cyan-700"
    },
    {
      id: 2,
      title: "Zero Waste Week Challenge",
      description: "Go an entire week without producing any non-recyclable waste and inspire others",
      difficulty: "Expert",
      points: 500,
      timeLimit: "7 days",
      category: "Waste",
      icon: "♻️",
      participants: 89,
      completed: false,
      gradient: "from-green-400 to-emerald-600",
      hoverGradient: "from-green-500 to-emerald-700"
    },
    {
      id: 3,
      title: "Solar Power Champion",
      description: "Install or use solar power for at least one device in your home and share your experience",
      difficulty: "Intermediate",
      points: 300,
      timeLimit: "14 days",
      category: "Energy",
      icon: "☀️",
      participants: 156,
      completed: true,
      gradient: "from-yellow-400 to-orange-600",
      hoverGradient: "from-yellow-500 to-orange-700"
    },
    {
      id: 4,
      title: "Green Commute Adventure",
      description: "Use eco-friendly transportation for all trips for one week and track your carbon savings",
      difficulty: "Intermediate",
      points: 250,
      timeLimit: "7 days",
      category: "Transport",
      icon: "🚲",
      participants: 198,
      completed: false,
      gradient: "from-teal-400 to-cyan-600",
      hoverGradient: "from-teal-500 to-cyan-700"
    },
    {
      id: 5,
      title: "Urban Garden Creator",
      description: "Create a beautiful small garden or grow plants in your living space and document the journey",
      difficulty: "Beginner",
      points: 200,
      timeLimit: "30 days",
      category: "Biodiversity",
      icon: "🌱",
      participants: 312,
      completed: false,
      gradient: "from-emerald-400 to-green-600",
      hoverGradient: "from-emerald-500 to-green-700"
    },
    {
      id: 6,
      title: "Plastic-Free Living",
      description: "Eliminate single-use plastics from your daily routine and inspire your community",
      difficulty: "Expert",
      points: 400,
      timeLimit: "14 days",
      category: "Waste",
      icon: "🚫",
      participants: 67,
      completed: false,
      gradient: "from-cyan-400 to-blue-600",
      hoverGradient: "from-cyan-500 to-blue-700"
    },
  ];

  const filteredChallenges = selectedCategory === "All" 
    ? challenges 
    : challenges.filter(challenge => challenge.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-100 text-green-800 border-green-300";
      case "Intermediate": return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "Expert": return "bg-red-100 text-red-800 border-red-300";
      default: return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 via-cyan-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Enhanced Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <motion.h1 
              className="text-6xl font-bold mb-6"
              animate={{
                background: [
                  "linear-gradient(45deg, #10b981, #06b6d4, #3b82f6)",
                  "linear-gradient(45deg, #06b6d4, #3b82f6, #059669)",
                  "linear-gradient(45deg, #3b82f6, #059669, #10b981)",
                  "linear-gradient(45deg, #059669, #10b981, #06b6d4)",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              style={{
                background: "linear-gradient(45deg, #10b981, #06b6d4, #3b82f6, #059669)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              🎯 Epic Eco Challenges
            </motion.h1>
            <p className="text-2xl text-gray-700 max-w-4xl mx-auto font-semibold">
              Take on exciting environmental challenges, earn amazing points, and make a real difference! 
              Choose your difficulty level and start your incredible green journey today! 🌟
            </p>
          </motion.div>

          {/* Enhanced Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category, index) => (
              <motion.button
                key={category.name}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ 
                  scale: 1.1, 
                  boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
                  rotateY: 10
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category.name)}
                className={`px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 border-4 ${
                  selectedCategory === category.name
                    ? `bg-gradient-to-r ${category.gradient} text-white shadow-2xl border-white/50 transform scale-110`
                    : "bg-white/80 text-gray-700 border-gray-200 hover:border-purple-300 shadow-lg backdrop-blur-sm"
                }`}
              >
                <span className="text-2xl mr-2">{category.icon}</span>
                {category.name}
              </motion.button>
            ))}
          </motion.div>

          {/* Enhanced Challenges Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredChallenges.map((challenge, index) => (
              <motion.div
                key={challenge.id}
                initial={{ opacity: 0, y: 50, rotateY: 90 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{ delay: 0.3 + index * 0.1, duration: 0.8 }}
                whileHover={{ 
                  y: -10, 
                  scale: 1.05,
                  boxShadow: "0 30px 60px rgba(0,0,0,0.2)",
                  rotateY: 5
                }}
                className={`bg-gradient-to-br ${challenge.gradient} rounded-3xl p-8 shadow-2xl border-4 border-white/30 cursor-pointer transition-all duration-500 transform-gpu ${
                  challenge.completed ? "opacity-80" : ""
                }`}
                onClick={() => setSelectedChallenge(challenge)}
              >
                {/* Challenge Header */}
                <div className="flex items-start justify-between mb-6">
                  <motion.div 
                    className="text-6xl"
                    animate={{ 
                      scale: [1, 1.2, 1],
                      rotate: [0, 10, -10, 0]
                    }}
                    transition={{ 
                      duration: 3, 
                      repeat: Infinity,
                      delay: index * 0.5 
                    }}
                  >
                    {challenge.icon}
                  </motion.div>
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`px-4 py-2 rounded-full text-sm font-bold border-2 ${getDifficultyColor(challenge.difficulty)}`}>
                      {challenge.difficulty}
                    </span>
                    {challenge.completed && (
                      <motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        className="text-green-500 text-3xl"
                      >
                        ✅
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Challenge Content */}
                <h3 className="text-2xl font-bold text-white mb-4 drop-shadow-lg">{challenge.title}</h3>
                <p className="text-white/95 mb-6 line-clamp-3 font-medium">{challenge.description}</p>

                {/* Challenge Stats */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between items-center bg-white/20 rounded-xl p-3 backdrop-blur-sm">
                    <span className="text-sm text-white/90 font-semibold">💎 Reward</span>
                    <motion.span 
                      className="font-bold text-white text-lg"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
                    >
                      +{challenge.points} pts
                    </motion.span>
                  </div>
                  <div className="flex justify-between items-center bg-white/20 rounded-xl p-3 backdrop-blur-sm">
                    <span className="text-sm text-white/90 font-semibold">⏰ Time Limit</span>
                    <span className="font-medium text-white">{challenge.timeLimit}</span>
                  </div>
                  <div className="flex justify-between items-center bg-white/20 rounded-xl p-3 backdrop-blur-sm">
                    <span className="text-sm text-white/90 font-semibold">👥 Participants</span>
                    <span className="font-medium text-white">{challenge.participants}</span>
                  </div>
                </div>

                {/* Action Button */}
                <motion.button
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 10px 30px rgba(255,255,255,0.3)"
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${
                    challenge.completed
                      ? "bg-gray-200 text-gray-600 cursor-not-allowed"
                      : "bg-white text-gray-800 hover:bg-gray-100 shadow-lg hover:shadow-xl"
                  }`}
                  disabled={challenge.completed}
                >
                  {challenge.completed ? "🎉 Completed!" : "🚀 Join Challenge"}
                </motion.button>

                {/* Floating particles for completed challenges */}
                {challenge.completed && (
                  <div className="absolute inset-0 pointer-events-none">
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-2xl"
                        style={{
                          left: `${20 + i * 15}%`,
                          top: `${20 + i * 10}%`,
                        }}
                        animate={{
                          y: [0, -20, 0],
                          opacity: [0.3, 0.8, 0.3],
                          scale: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 2 + i * 0.5,
                          repeat: Infinity,
                          delay: i * 0.3,
                        }}
                      >
                        ✨
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Enhanced Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-16 text-center"
          >
            <div className="bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 rounded-3xl p-12 shadow-2xl relative overflow-hidden">
              {/* Animated background elements */}
              <div className="absolute inset-0">
                {[...Array(10)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full bg-white/10"
                    style={{
                      width: `${30 + i * 20}px`,
                      height: `${30 + i * 20}px`,
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      x: [0, 50, -50, 0],
                      y: [0, -50, 50, 0],
                      scale: [1, 1.3, 0.7, 1],
                    }}
                    transition={{
                      duration: 4 + i,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                ))}
              </div>

              <div className="relative z-10">
                <motion.h2 
                  className="text-5xl font-bold text-white mb-6"
                  animate={{
                    textShadow: [
                      "0 0 20px rgba(255,255,255,0.5)",
                      "0 0 40px rgba(255,255,255,1)",
                      "0 0 20px rgba(255,255,255,0.5)",
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🌟 Ready to Change the World? 🌟
                </motion.h2>
                <p className="text-2xl text-white/95 mb-8 font-semibold max-w-3xl mx-auto">
                  Join thousands of eco-warriors making a real difference! Every challenge you complete brings us closer to a greener planet! 🌍
                </p>
                <div className="flex flex-wrap gap-6 justify-center">
                  <motion.button
                    whileHover={{ 
                      scale: 1.1,
                      boxShadow: "0 20px 40px rgba(255,255,255,0.3)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-4 bg-white text-emerald-600 font-bold text-xl rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 border-4 border-cyan-300"
                  >
                    🚀 Start First Challenge
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-4 bg-white/20 backdrop-blur-md text-white font-bold text-xl rounded-full border-4 border-white/30 hover:bg-white/30 transition-all duration-300"
                  >
                    📊 View Leaderboard
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}