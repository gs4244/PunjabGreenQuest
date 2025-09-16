import { motion } from "framer-motion";
import Layout from "../components/Layout";
import AnimatedCounter from "../components/AnimatedCounter";
import { useState } from "react";

// Type definitions
interface Badge {
  id: number;
  name: string;
  icon: string;
  description: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  gradient: string;
}

interface UserProfile {
  name: string;
  avatar: string;
  title: string;
  school: string;
  district: string;
  gradeLevel: string;
  level: number;
  currentXP: number;
  nextLevelXP: number;
  totalPoints: number;
  challengesCompleted: number;
  currentStreak: number;
  co2Saved: number;
  joinedDate: string;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  ecoTip: string;
}

// Enhanced Badge System
const BadgeSystem = ({ userBadges, availableBadges }: { userBadges: number[], availableBadges: Badge[] }) => {
  const [selectedBadge, setSelectedBadge] = useState<Badge | null>(null);
  const [isReading, setIsReading] = useState<boolean>(false);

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
    <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-2 border-emerald-200">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent flex items-center">
          <span className="mr-2">🏅</span>Badge Collection
        </h3>
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => readAloud("Badge collection shows your achievements in environmental learning. You have earned badges for completing challenges and demonstrating eco-friendly behaviors.")}
          disabled={isReading}
          className={`px-4 py-2 rounded-full text-sm font-bold ${
            isReading ? 'bg-orange-500 text-white' : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
          }`}
        >
          {isReading ? '🔊 Reading...' : '🔊'}
        </motion.button>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
        {availableBadges.map((badge, index) => {
          const isEarned = userBadges.includes(badge.id);
          return (
            <motion.div
              key={badge.id}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.1, rotateY: 10 }}
              onClick={() => setSelectedBadge(badge)}
              className={`relative cursor-pointer p-4 rounded-2xl text-center ${
                isEarned 
                  ? `bg-gradient-to-br ${badge.gradient} text-white shadow-lg` 
                  : 'bg-gray-100 text-gray-400 opacity-60'
              }`}
            >
              <motion.div
                animate={isEarned ? { 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                } : {}}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.5 }}
                className="text-3xl mb-2"
              >
                {badge.icon}
              </motion.div>
              <p className="text-xs font-bold">{badge.name}</p>
              {isEarned && badge.rarity === 'legendary' && (
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute -top-2 -right-2 text-xl"
                >
                  👑
                </motion.div>
              )}
              {isEarned && (
                <div className="absolute -top-1 -left-1 text-lg">✨</div>
              )}
            </motion.div>
          );
        })}
      </div>

      {selectedBadge && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border-2 border-blue-200"
        >
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-blue-800 flex items-center">
              <span className="text-2xl mr-2">{selectedBadge.icon}</span>
              {selectedBadge.name}
            </h4>
            <button
              onClick={() => setSelectedBadge(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              ✕
            </button>
          </div>
          <p className="text-blue-700 mb-2">{selectedBadge.description}</p>
          <div className="flex justify-between items-center">
            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
              selectedBadge.rarity === 'common' ? 'bg-gray-200 text-gray-700' :
              selectedBadge.rarity === 'rare' ? 'bg-blue-200 text-blue-700' :
              selectedBadge.rarity === 'epic' ? 'bg-purple-200 text-purple-700' :
              'bg-yellow-200 text-yellow-700'
            }`}>
              {selectedBadge.rarity.toUpperCase()}
            </span>
            <span className="text-sm text-green-600 font-bold">
              {userBadges.includes(selectedBadge.id) ? '✅ EARNED' : '🔒 LOCKED'}
            </span>
          </div>
        </motion.div>
      )}
    </div>
  );
};

// Enhanced Profile System
const ProfileSystem = ({ userProfile }: { userProfile: UserProfile }) => {
  const [isReading, setIsReading] = useState<boolean>(false);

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
    <div className="bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
      {/* Background Animation */}
      <div className="absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/10"
            style={{
              width: `${20 + i * 15}px`,
              height: `${20 + i * 15}px`,
              left: `${20 + i * 15}%`,
              top: `${20 + i * 10}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{ duration: 3 + i, repeat: Infinity }}
          />
        ))}
      </div>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center space-x-4">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl border-4 border-white/30"
            >
              {userProfile.avatar}
            </motion.div>
            <div>
              <h2 className="text-2xl font-bold">{userProfile.name}</h2>
              <p className="opacity-90">{userProfile.title}</p>
              <p className="text-sm opacity-80">{userProfile.school} • {userProfile.district}</p>
            </div>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={() => readAloud(`Profile for ${userProfile.name}. Level ${userProfile.level} environmental explorer from ${userProfile.school} in ${userProfile.district}. You have completed ${userProfile.challengesCompleted} challenges and earned ${userProfile.totalPoints} points.`)}
            disabled={isReading}
            className={`p-3 rounded-full ${
              isReading ? 'bg-orange-500' : 'bg-white/20 hover:bg-white/30'
            } backdrop-blur-sm transition-all`}
          >
            {isReading ? '🔊' : '🔊'}
          </motion.button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-2xl font-bold"
            >
              {userProfile.level}
            </motion.div>
            <p className="text-sm opacity-80">Level</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{userProfile.totalPoints}</div>
            <p className="text-sm opacity-80">Total Points</p>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold">{userProfile.challengesCompleted}</div>
            <p className="text-sm opacity-80">Challenges</p>
          </div>
          <div className="text-center">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-2xl font-bold"
            >
              {userProfile.currentStreak}
            </motion.div>
            <p className="text-sm opacity-80">Day Streak</p>
          </div>
        </div>

        {/* Progress Bars */}
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Level Progress</span>
              <span>{userProfile.currentXP}/{userProfile.nextLevelXP} XP</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <motion.div
                className="bg-white rounded-full h-2"
                initial={{ width: 0 }}
                animate={{ width: `${(userProfile.currentXP / userProfile.nextLevelXP) * 100}%` }}
                transition={{ duration: 1.5 }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Environmental Impact</span>
              <span>{userProfile.co2Saved}kg CO₂ Saved</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <motion.div
                className="bg-green-300 rounded-full h-2"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((userProfile.co2Saved / 1000) * 100, 100)}%` }}
                transition={{ duration: 1.5, delay: 0.3 }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Grade-Level Specific Quiz Component
const GradeBasedQuiz = ({ gradeLevel, onClose, onComplete }: { 
  gradeLevel: string, 
  onClose: () => void, 
  onComplete: (score: number) => void 
}) => {
  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isReading, setIsReading] = useState<boolean>(false);

  const quizData: Record<string, QuizQuestion[]> = {
    primary: [
      {
        question: "What happens when you leave the water tap running?",
        options: ["Water gets saved", "Water gets wasted", "Nothing happens", "Water becomes dirty"],
        correct: 1,
        explanation: "When we leave taps running, clean water gets wasted. Always turn off taps when not using!",
        ecoTip: "💧 Remember: Turn off the tap while brushing your teeth!"
      },
      {
        question: "Where should we put empty plastic bottles?",
        options: ["In the dustbin", "In the recycling bin", "On the ground", "In water"],
        correct: 1,
        explanation: "Plastic bottles should go in recycling bins so they can be made into new things!",
        ecoTip: "♻️ Recycling helps keep our planet clean!"
      }
    ],
    secondary: [
      {
        question: "What is the main cause of global warming?",
        options: ["Too much rain", "Greenhouse gases", "Cold weather", "Ocean waves"],
        correct: 1,
        explanation: "Greenhouse gases like CO₂ trap heat in our atmosphere, causing global warming.",
        ecoTip: "🌱 Plant trees - they absorb CO₂ and give us oxygen!"
      }
    ],
    highschool: [
      {
        question: "What percentage of global greenhouse gas emissions come from agriculture?",
        options: ["5%", "14%", "24%", "45%"],
        correct: 2,
        explanation: "Agriculture contributes about 24% of global greenhouse gas emissions, including methane from livestock.",
        ecoTip: "🌿 Consider eating more plant-based meals to reduce your carbon footprint!"
      }
    ],
    college: [
      {
        question: "What is the concept of 'carbon neutrality'?",
        options: ["No carbon usage", "Equal carbon absorption and emission", "Reducing carbon by 50%", "Using only renewable energy"],
        correct: 1,
        explanation: "Carbon neutrality means balancing carbon emissions with an equivalent amount of carbon removal or offsetting.",
        ecoTip: "🎯 Calculate your carbon footprint and explore offset opportunities!"
      }
    ],
    postgrad: [
      {
        question: "Which policy instrument is most effective for reducing industrial emissions?",
        options: ["Carbon tax", "Cap-and-trade", "Regulatory standards", "All combined approach"],
        correct: 3,
        explanation: "Research shows that a combined approach using multiple policy instruments is most effective for emission reduction.",
        ecoTip: "📊 Advocate for comprehensive environmental policies in your region!"
      }
    ]
  };

  const questions = quizData[gradeLevel] || quizData.primary;

  const readAloud = (text: string): void => {
    if ('speechSynthesis' in window) {
      setIsReading(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.onend = () => setIsReading(false);
      speechSynthesis.speak(utterance);
    }
  };

  const handleAnswer = (answerIndex: number): void => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    if (answerIndex === questions[currentQuestion].correct) {
      setScore(score + 100);
    }
  };

  const nextQuestion = (): void => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setShowResult(false);
      setSelectedAnswer(null);
    } else {
      onComplete(score);
    }
  };

  const question = questions[currentQuestion];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
    >
      <div className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-emerald-600 capitalize">
            🧠 {gradeLevel} Level Quiz
          </h3>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => readAloud(question.question)}
              disabled={isReading}
              className={`p-2 rounded-full ${
                isReading ? 'bg-orange-500 text-white' : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
              }`}
            >
              {isReading ? '🔊' : '🔊'}
            </motion.button>
            <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl">✕</button>
          </div>
        </div>

        <div className="mb-6">
          <p className="text-sm text-gray-600 mb-2">Question {currentQuestion + 1} of {questions.length}</p>
          <h4 className="text-xl font-semibold text-gray-800 mb-4">{question.question}</h4>
        </div>

        <div className="space-y-3 mb-6">
          {question.options.map((option, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.02 }}
              onClick={() => !showResult && handleAnswer(index)}
              disabled={showResult}
              className={`w-full p-4 rounded-xl text-left transition-all ${
                showResult
                  ? index === question.correct
                    ? 'bg-green-100 border-2 border-green-500 text-green-800'
                    : selectedAnswer === index
                    ? 'bg-red-100 border-2 border-red-500 text-red-800'
                    : 'bg-gray-100 text-gray-500'
                  : 'bg-gray-50 hover:bg-emerald-50 border-2 border-gray-200 hover:border-emerald-300'
              }`}
            >
              {option}
            </motion.button>
          ))}
        </div>

        {showResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-blue-50 rounded-2xl p-6 mb-6"
          >
            <h5 className="font-bold text-blue-800 mb-2">📖 Learn More:</h5>
            <p className="text-blue-700 mb-3">{question.explanation}</p>
            <p className="text-emerald-700 font-medium bg-emerald-100 p-3 rounded-lg">
              {question.ecoTip}
            </p>
          </motion.div>
        )}

        {showResult && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            whileHover={{ scale: 1.05 }}
            onClick={nextQuestion}
            className="w-full bg-emerald-500 text-white py-3 rounded-2xl font-bold hover:bg-emerald-600 transition-all"
          >
            {currentQuestion < questions.length - 1 ? 'Next Question 🚀' : 'Finish Quiz 🎉'}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};

export default function Dashboard() {
  const [showQuiz, setShowQuiz] = useState<boolean>(false);
  const [showProfile, setShowProfile] = useState<boolean>(false);
  const [isReading, setIsReading] = useState<boolean>(false);

  // Mock user data - in real app, this would come from API
  const userProfile: UserProfile = {
    name: "Arjun Singh",
    avatar: "👨‍🎓",
    title: "Environmental Champion",
    school: "Green Valley School",
    district: "Ludhiana",
    gradeLevel: "secondary",
    level: 12,
    currentXP: 2450,
    nextLevelXP: 3000,
    totalPoints: 15420,
    challengesCompleted: 34,
    currentStreak: 7,
    co2Saved: 245,
    joinedDate: "2024-01-15"
  };

  const userBadges: number[] = [1, 2, 5, 7, 9]; // IDs of earned badges

  const availableBadges: Badge[] = [
    { id: 1, name: "Water Saver", icon: "💧", description: "Saved 100L of water", rarity: "common", gradient: "from-blue-400 to-blue-600" },
    { id: 2, name: "Eco Warrior", icon: "🌱", description: "Completed 10 challenges", rarity: "common", gradient: "from-green-400 to-green-600" },
    { id: 3, name: "Quiz Master", icon: "🧠", description: "Perfect score on 5 quizzes", rarity: "rare", gradient: "from-purple-400 to-purple-600" },
    { id: 4, name: "Tree Hugger", icon: "🌳", description: "Planted 5 trees", rarity: "rare", gradient: "from-green-500 to-emerald-600" },
    { id: 5, name: "Streak Legend", icon: "🔥", description: "30-day streak", rarity: "epic", gradient: "from-orange-400 to-red-600" },
    { id: 6, name: "Green Guru", icon: "🕉️", description: "Mentor 10 students", rarity: "epic", gradient: "from-teal-400 to-cyan-600" },
    { id: 7, name: "CO₂ Champion", icon: "🏆", description: "Saved 500kg CO₂", rarity: "legendary", gradient: "from-yellow-400 to-orange-600" },
    { id: 8, name: "Planet Protector", icon: "🌍", description: "Ultimate achievement", rarity: "legendary", gradient: "from-indigo-400 to-purple-600" },
    { id: 9, name: "Voice Leader", icon: "🎤", description: "Used voice features 50 times", rarity: "rare", gradient: "from-pink-400 to-rose-600" },
    { id: 10, name: "Punjab Pride", icon: "🏅", description: "Top 10 in Punjab", rarity: "legendary", gradient: "from-purple-500 to-pink-600" }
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
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 via-cyan-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Enhanced Welcome Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <motion.h1 
              className="text-6xl font-bold mb-4"
              animate={{
                background: [
                  "linear-gradient(45deg, #10b981, #06b6d4)",
                  "linear-gradient(45deg, #06b6d4, #3b82f6)",
                  "linear-gradient(45deg, #3b82f6, #059669)",
                  "linear-gradient(45deg, #059669, #10b981)",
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
              Welcome back, {userProfile.name}! 🌟
            </motion.h1>
            <p className="text-2xl text-gray-700 font-semibold mb-4">Ready to continue your green learning journey? 🚀</p>
            
            {/* Voice & Profile Controls */}
            <div className="flex justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => readAloud(`Welcome back ${userProfile.name}! You are currently at level ${userProfile.level} with ${userProfile.totalPoints} total points. You have completed ${userProfile.challengesCompleted} challenges and are on a ${userProfile.currentStreak} day streak. Keep up the great work in making Punjab greener!`)}
                disabled={isReading}
                className={`px-6 py-3 rounded-full font-bold ${
                  isReading ? 'bg-orange-500 text-white' : 'bg-emerald-600 text-white hover:bg-emerald-700'
                }`}
              >
                {isReading ? '🔊 Reading...' : '🔊 Read My Stats'}
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setShowProfile(true)}
                className="px-6 py-3 bg-cyan-600 text-white rounded-full font-bold hover:bg-cyan-700"
              >
                👤 View Full Profile
              </motion.button>
            </div>
          </motion.div>

          {/* Profile Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mb-8"
          >
            <ProfileSystem userProfile={userProfile} />
          </motion.div>

          {/* Main Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            {/* Badge System */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <BadgeSystem userBadges={userBadges} availableBadges={availableBadges} />
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-6"
            >
              {/* Grade-Level Quiz */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-2 border-cyan-200">
                <h3 className="text-2xl font-bold text-cyan-700 mb-4 flex items-center">
                  <span className="mr-2">🧠</span>
                  {userProfile.gradeLevel.charAt(0).toUpperCase() + userProfile.gradeLevel.slice(1)} Level Learning
                </h3>
                <p className="text-gray-600 mb-4">
                  Take quizzes designed specifically for your grade level and learning pace.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setShowQuiz(true)}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-3 rounded-2xl font-bold"
                >
                  🎯 Start {userProfile.gradeLevel.charAt(0).toUpperCase() + userProfile.gradeLevel.slice(1)} Quiz
                </motion.button>
              </div>

              {/* Learning Progress */}
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border-2 border-emerald-200">
                <h3 className="text-2xl font-bold text-emerald-700 mb-4 flex items-center">
                  <span className="mr-2">📚</span>Today&apos;s Learning Goal
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-700">Daily Challenge Progress</span>
                    <span className="text-emerald-600 font-bold">3/5 completed</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <motion.div
                      className="bg-gradient-to-r from-emerald-400 to-green-500 h-3 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: '60%' }}
                      transition={{ duration: 1.5 }}
                    />
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="w-full mt-4 bg-gradient-to-r from-emerald-500 to-green-500 text-white py-3 rounded-2xl font-bold"
                >
                  📖 Continue Learning Path
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Enhanced Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-center"
          >
            <div className="bg-gradient-to-r from-emerald-500 via-teal-500 via-cyan-500 to-blue-500 rounded-3xl p-8 text-white shadow-2xl">
              <h2 className="text-4xl font-bold mb-4">🚀 Ready for your next adventure?</h2>
              <p className="text-xl mb-6 opacity-95">
                Explore new challenges, compete with friends, and make Punjab greener!
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="px-8 py-3 bg-white text-emerald-600 font-bold rounded-full hover:shadow-lg"
                >
                  🎯 New Challenges
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="px-8 py-3 bg-white/20 backdrop-blur-md border border-white/30 font-bold rounded-full hover:bg-white/30"
                >
                  🏆 Leaderboard
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  onClick={() => readAloud("Explore new challenges and compete with friends to make Punjab greener. Check out the leaderboard to see how you rank among other environmental champions!")}
                  disabled={isReading}
                  className={`px-8 py-3 rounded-full font-bold border border-white/30 ${
                    isReading ? 'bg-orange-500' : 'bg-white/20 backdrop-blur-md hover:bg-white/30'
                  }`}
                >
                  {isReading ? '🔊 Reading...' : '🔊 Learn More'}
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Quiz Modal */}
          {showQuiz && (
            <GradeBasedQuiz
              gradeLevel={userProfile.gradeLevel}
              onClose={() => setShowQuiz(false)}
              onComplete={(score) => {
                setShowQuiz(false);
                console.log('Quiz completed with score:', score);
              }}
            />
          )}

          {/* Full Profile Modal */}
          {showProfile && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            >
              <motion.div
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                className="bg-white rounded-3xl p-8 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-3xl font-bold text-emerald-700">👤 Complete Profile</h2>
                  <button
                    onClick={() => setShowProfile(false)}
                    className="text-gray-400 hover:text-gray-600 text-2xl"
                  >
                    ✕
                  </button>
                </div>
                
                <ProfileSystem userProfile={userProfile} />
                
                <div className="mt-6 space-y-4">
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <h3 className="font-bold text-gray-800 mb-2">📊 Detailed Statistics</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>Member since: {userProfile.joinedDate}</div>
                      <div>Favorite subject: Environmental Science</div>
                      <div>Best streak: 21 days</div>
                      <div>Total quiz attempts: 127</div>
                    </div>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white py-3 rounded-2xl font-bold"
                  >
                    📝 Edit Profile Settings
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
}