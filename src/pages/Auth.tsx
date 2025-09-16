import { motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  gradeLevel: string;
  school: string;
  district: string;
}

interface GradeLevel {
  value: string;
  label: string;
}

export default function Auth() {
  const [isLogin, setIsLogin] = useState<boolean>(true);
  const [isReading, setIsReading] = useState<boolean>(false);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    gradeLevel: '',
    school: '',
    district: ''
  });

  const gradeLevels: GradeLevel[] = [
    { value: 'primary', label: 'Primary (Grades 1-4)' },
    { value: 'secondary', label: 'Secondary (Grades 5-9)' },
    { value: 'highschool', label: 'High School (Grades 10-12)' },
    { value: 'college', label: 'College (Undergraduate)' },
    { value: 'postgrad', label: 'Post-Graduate (Masters/PhD)' }
  ];

  const punjabDistricts: string[] = [
    'Amritsar', 'Ludhiana', 'Jalandhar', 'Patiala', 'Bathinda',
    'Mohali', 'Ferozepur', 'Gurdaspur', 'Hoshiarpur', 'Kapurthala',
    'Mansa', 'Muktsar', 'Pathankot', 'Rupnagar', 'Sangrur',
    'Shaheed Bhagat Singh Nagar', 'Tarn Taran', 'Faridkot',
    'Fatehgarh Sahib', 'Fazilka', 'Barnala', 'Moga'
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

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    console.log(isLogin ? 'Login' : 'Register', formData);
  };

  const handleInputChange = (field: keyof FormData, value: string): void => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-12">
        <div className="max-w-md mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl shadow-2xl p-8 border-4 border-emerald-200"
          >
            {/* Header */}
            <div className="text-center mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="text-6xl mb-4"
              >
                🌱
              </motion.div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent mb-2">
                {isLogin ? 'Welcome Back!' : 'Join the Quest!'}
              </h1>
              <p className="text-gray-600 mb-4">
                {isLogin ? 'Continue your green journey' : 'Start your environmental adventure'}
              </p>
              
              {/* Voice Controls */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => readAloud(
                  isLogin 
                    ? "Welcome back to Punjab Green Quest! Please log in to continue your environmental learning journey."
                    : "Join Punjab Green Quest today! Create your account to start learning about environmental protection and compete with students across Punjab."
                )}
                disabled={isReading}
                className={`px-4 py-2 rounded-full text-sm font-bold ${
                  isReading 
                    ? 'bg-orange-500 text-white' 
                    : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                } transition-all`}
              >
                {isReading ? '🔊 Reading...' : '🔊 Read Aloud'}
              </motion.button>
            </div>

            {/* Tab Switcher */}
            <div className="flex mb-8 bg-gray-100 rounded-2xl p-1">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsLogin(true)}
                className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                  isLogin 
                    ? 'bg-emerald-500 text-white shadow-lg' 
                    : 'text-gray-600 hover:text-emerald-600'
                }`}
              >
                Login
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setIsLogin(false)}
                className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                  !isLogin 
                    ? 'bg-cyan-500 text-white shadow-lg' 
                    : 'text-gray-600 hover:text-cyan-600'
                }`}
              >
                Register
              </motion.button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field (Register Only) */}
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    📝 Full Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-all"
                    placeholder="Enter your full name"
                    required
                  />
                </motion.div>
              )}

              {/* Email Field */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  📧 Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-all"
                  placeholder="Enter your email"
                  required
                />
              </div>

              {/* Password Field */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">
                  🔒 Password
                </label>
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => handleInputChange('password', e.target.value)}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-all"
                  placeholder="Enter your password"
                  required
                />
              </div>

              {/* Register-specific fields */}
              {!isLogin && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-6"
                >
                  {/* Confirm Password */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      🔒 Confirm Password
                    </label>
                    <input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-all"
                      placeholder="Confirm your password"
                      required
                    />
                  </div>

                  {/* Grade Level */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      🎓 Grade Level
                    </label>
                    <select
                      value={formData.gradeLevel}
                      onChange={(e) => handleInputChange('gradeLevel', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-all"
                      required
                    >
                      <option value="">Select your grade level</option>
                      {gradeLevels.map(level => (
                        <option key={level.value} value={level.value}>
                          {level.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* School */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      🏫 School/College Name
                    </label>
                    <input
                      type="text"
                      value={formData.school}
                      onChange={(e) => handleInputChange('school', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-all"
                      placeholder="Enter your school/college name"
                      required
                    />
                  </div>

                  {/* District */}
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">
                      🗺️ District (Punjab)
                    </label>
                    <select
                      value={formData.district}
                      onChange={(e) => handleInputChange('district', e.target.value)}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:outline-none transition-all"
                      required
                    >
                      <option value="">Select your district</option>
                      {punjabDistricts.map(district => (
                        <option key={district} value={district}>
                          {district}
                        </option>
                      ))}
                    </select>
                  </div>
                </motion.div>
              )}

              {/* Submit Button */}
              <Link to="/dashboard">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-4 rounded-xl font-bold text-white text-lg shadow-lg hover:shadow-xl transition-all ${
                    isLogin 
                      ? 'bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700'
                      : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700'
                  }`}
                >
                  {isLogin ? '🚀 Login & Continue' : '🌟 Create Account & Start'}
                </motion.button>
              </Link>
            </form>

            {/* Additional Options */}
            <div className="mt-8 text-center space-y-4">
              {isLogin && (
                <p className="text-sm text-gray-600">
                  <a href="#" className="text-emerald-600 hover:text-emerald-700 font-medium">
                    Forgot your password?
                  </a>
                </p>
              )}
              
              <div className="border-t border-gray-200 pt-4">
                <p className="text-sm text-gray-600">
                  {isLogin ? "Don't have an account? " : "Already have an account? "}
                  <button
                    onClick={() => setIsLogin(!isLogin)}
                    className={`font-bold hover:underline ${
                      isLogin ? 'text-cyan-600 hover:text-cyan-700' : 'text-emerald-600 hover:text-emerald-700'
                    }`}
                  >
                    {isLogin ? 'Sign up here' : 'Login here'}
                  </button>
                </p>
              </div>
            </div>

            {/* Quick Demo Access */}
            <div className="mt-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl border-2 border-yellow-200">
              <p className="text-center text-sm text-gray-700 mb-3">
                🎮 Want to try without registering?
              </p>
              <Link to="/dashboard">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold py-3 rounded-xl"
                >
                  🚀 Continue as Guest
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}