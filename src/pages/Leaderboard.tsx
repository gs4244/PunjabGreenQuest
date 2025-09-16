import { motion } from "framer-motion";
import Layout from "../components/Layout";
import { useState } from "react";

interface Player {
  id: number;
  name: string;
  avatar: string;
  points: number;
  level: number;
  badges: string[];
  school?: string;
  rank: number;
  weeklyPoints: number;
  co2Saved: number;
}

export default function Leaderboard() {
  const [selectedTab, setSelectedTab] = useState<"overall" | "weekly" | "schools">("overall");
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null);

  const players: Player[] = [
    {
      id: 1,
      name: "Arjun Singh",
      avatar: "👨‍🎓",
      points: 15420,
      level: 18,
      badges: ["🌱", "💧", "♻️", "🏆"],
      school: "Green Valley School",
      rank: 1,
      weeklyPoints: 890,
      co2Saved: 245,
    },
    {
      id: 2,
      name: "Priya Kaur",
      avatar: "👩‍🎓",
      points: 14850,
      level: 17,
      badges: ["🌱", "💧", "☀️"],
      school: "Eco Warriors Academy",
      rank: 2,
      weeklyPoints: 750,
      co2Saved: 220,
    },
    {
      id: 3,
      name: "Rohit Sharma",
      avatar: "👨‍💻",
      points: 13990,
      level: 16,
      badges: ["♻️", "🚲", "🌳"],
      school: "Nature's Pride School",
      rank: 3,
      weeklyPoints: 680,
      co2Saved: 198,
    },
    {
      id: 4,
      name: "Simran Gill",
      avatar: "👩‍🔬",
      points: 12750,
      level: 15,
      badges: ["🌱", "💧"],
      school: "Earth Guardians High",
      rank: 4,
      weeklyPoints: 620,
      co2Saved: 175,
    },
    {
      id: 5,
      name: "Manpreet Brar",
      avatar: "👨‍🌾",
      points: 11890,
      level: 14,
      badges: ["🌳", "🚲"],
      school: "Sustainable Future College",
      rank: 5,
      weeklyPoints: 580,
      co2Saved: 160,
    },
  ];

  const schools = [
    { name: "Green Valley School", totalPoints: 45670, students: 234, avgPoints: 195 },
    { name: "Eco Warriors Academy", totalPoints: 42340, students: 198, avgPoints: 214 },
    { name: "Nature's Pride School", totalPoints: 38920, students: 156, avgPoints: 249 },
    { name: "Earth Guardians High", totalPoints: 35680, students: 189, avgPoints: 189 },
    { name: "Sustainable Future College", totalPoints: 33450, students: 167, avgPoints: 200 },
  ];

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return "🥇";
      case 2: return "🥈";
      case 3: return "🥉";
      default: return `#${rank}`;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return "from-yellow-400 to-yellow-600";
      case 2: return "from-gray-300 to-gray-500";
      case 3: return "from-orange-400 to-orange-600";
      default: return "from-blue-400 to-blue-600";
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-gray-800 mb-4">🏆 Leaderboard</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how you stack up against other eco-warriors! Compete, climb the ranks, 
            and celebrate environmental achievements together.
          </p>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-8"
        >
          <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-100">
            {[
              { key: "overall", label: "Overall", icon: "🌟" },
              { key: "weekly", label: "This Week", icon: "📅" },
              { key: "schools", label: "Schools", icon: "🏫" },
            ].map((tab) => (
              <motion.button
                key={tab.key}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedTab(tab.key as any)}
                className={`px-6 py-3 rounded-xl font-medium transition-all flex items-center space-x-2 ${
                  selectedTab === tab.key
                    ? "bg-green-500 text-white shadow-lg"
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Top 3 Podium */}
        {selectedTab !== "schools" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="mb-12"
          >
            <div className="flex justify-center items-end space-x-8">
              {/* 2nd Place */}
              <motion.div
                initial={{ y: 50 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <div className="bg-gradient-to-br from-gray-300 to-gray-500 rounded-2xl p-6 mb-4 h-32 flex flex-col justify-end">
                  <div className="text-4xl mb-2">{players[1].avatar}</div>
                  <div className="text-white font-bold">{players[1].name}</div>
                  <div className="text-white/80 text-sm">
                    {selectedTab === "weekly" ? players[1].weeklyPoints : players[1].points} pts
                  </div>
                </div>
                <div className="text-4xl">🥈</div>
              </motion.div>

              {/* 1st Place */}
              <motion.div
                initial={{ y: 50 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-center"
              >
                <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-2xl p-6 mb-4 h-40 flex flex-col justify-end relative">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-2xl"
                  >
                    👑
                  </motion.div>
                  <div className="text-4xl mb-2">{players[0].avatar}</div>
                  <div className="text-white font-bold">{players[0].name}</div>
                  <div className="text-white/80 text-sm">
                    {selectedTab === "weekly" ? players[0].weeklyPoints : players[0].points} pts
                  </div>
                </div>
                <div className="text-4xl">🥇</div>
              </motion.div>

              {/* 3rd Place */}
              <motion.div
                initial={{ y: 50 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-center"
              >
                <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl p-6 mb-4 h-28 flex flex-col justify-end">
                  <div className="text-4xl mb-2">{players[2].avatar}</div>
                  <div className="text-white font-bold">{players[2].name}</div>
                  <div className="text-white/80 text-sm">
                    {selectedTab === "weekly" ? players[2].weeklyPoints : players[2].points} pts
                  </div>
                </div>
                <div className="text-4xl">🥉</div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* Leaderboard List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden"
        >
          {selectedTab === "schools" ? (
            // Schools Leaderboard
            <div className="divide-y divide-gray-100">
              {schools.map((school, index) => (
                <motion.div
                  key={school.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="p-6 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${getRankColor(index + 1)} flex items-center justify-center text-white font-bold text-lg`}>
                        {index + 1}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800 text-lg">{school.name}</h3>
                        <p className="text-gray-600">{school.students} students • Avg: {school.avgPoints} pts/student</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">{school.totalPoints.toLocaleString()}</div>
                      <div className="text-sm text-gray-500">Total Points</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            // Individual Players Leaderboard
            <div className="divide-y divide-gray-100">
              {players.map((player, index) => (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  whileHover={{ backgroundColor: "rgba(249, 250, 251, 1)" }}
                  className="p-6 cursor-pointer transition-colors"
                  onClick={() => setSelectedPlayer(player)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${getRankColor(player.rank)} flex items-center justify-center text-white font-bold text-lg`}>
                        {player.rank <= 3 ? getRankIcon(player.rank) : player.rank}
                      </div>
                      <div className="text-3xl">{player.avatar}</div>
                      <div>
                        <h3 className="font-bold text-gray-800 text-lg">{player.name}</h3>
                        <div className="flex items-center space-x-2">
                          <span className="text-gray-600">Level {player.level}</span>
                          {player.school && (
                            <>
                              <span className="text-gray-400">•</span>
                              <span className="text-blue-600 text-sm">{player.school}</span>
                            </>
                          )}
                        </div>
                        <div className="flex space-x-1 mt-1">
                          {player.badges.map((badge, badgeIndex) => (
                            <span key={badgeIndex} className="text-lg">{badge}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedTab === "weekly" ? player.weeklyPoints : player.points}
                      </div>
                      <div className="text-sm text-gray-500">
                        {selectedTab === "weekly" ? "This Week" : "Total Points"}
                      </div>
                      <div className="text-xs text-green-600 mt-1">
                        🌱 {player.co2Saved}kg CO₂ saved
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Player Profile Modal */}
        {selectedPlayer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPlayer(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-white rounded-2xl p-8 max-w-md w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{selectedPlayer.avatar}</div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedPlayer.name}</h2>
                <div className="flex justify-center items-center space-x-2 mb-4">
                  <span className={`px-3 py-1 rounded-full bg-gradient-to-r ${getRankColor(selectedPlayer.rank)} text-white font-bold`}>
                    Rank {selectedPlayer.rank}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 font-bold">
                    Level {selectedPlayer.level}
                  </span>
                </div>
                {selectedPlayer.school && (
                  <p className="text-blue-600 font-medium">{selectedPlayer.school}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-green-50 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold text-green-600">{selectedPlayer.points}</div>
                  <div className="text-sm text-green-700">Total Points</div>
                </div>
                <div className="bg-blue-50 p-4 rounded-xl text-center">
                  <div className="text-2xl font-bold text-blue-600">{selectedPlayer.co2Saved}kg</div>
                  <div className="text-sm text-blue-700">CO₂ Saved</div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-bold text-gray-800 mb-3">Achievements</h3>
                <div className="flex justify-center space-x-2">
                  {selectedPlayer.badges.map((badge, index) => (
                    <motion.span
                      key={index}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-3xl"
                    >
                      {badge}
                    </motion.span>
                  ))}
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedPlayer(null)}
                className="w-full py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-bold rounded-xl hover:shadow-lg transition-all"
              >
                Close Profile
              </motion.button>
            </motion.div>
          </motion.div>
        )}

        {/* Your Rank Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-8"
        >
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-4xl">👤</div>
                <div>
                  <h3 className="text-xl font-bold">Your Current Rank</h3>
                  <p className="opacity-90">Keep climbing to reach the top!</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">#23</div>
                <div className="text-sm opacity-80">Out of 1,247 players</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
}