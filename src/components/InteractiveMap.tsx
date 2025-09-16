import { motion } from "framer-motion";
import { useState } from "react";

interface School {
  id: number;
  name: string;
  x: number;
  y: number;
  students: number;
  co2Saved: number;
}

export default function InteractiveMap() {
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);

  const schools: School[] = [
    { id: 1, name: "Green Valley School", x: 25, y: 30, students: 450, co2Saved: 1200 },
    { id: 2, name: "Eco Warriors Academy", x: 60, y: 45, students: 320, co2Saved: 890 },
    { id: 3, name: "Nature's Pride School", x: 40, y: 60, students: 280, co2Saved: 750 },
    { id: 4, name: "Earth Guardians High", x: 70, y: 25, students: 380, co2Saved: 1050 },
    { id: 5, name: "Sustainable Future College", x: 35, y: 80, students: 520, co2Saved: 1400 },
  ];

  return (
    <div className="relative w-full h-96 bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl overflow-hidden">
      {/* Punjab outline background */}
      <div className="absolute inset-0 opacity-10">
        <svg viewBox="0 0 400 300" className="w-full h-full">
          <path
            d="M50 50 L350 50 L350 250 L50 250 Z"
            fill="currentColor"
            className="text-green-600"
          />
        </svg>
      </div>

      {/* School pins */}
      {schools.map((school) => (
        <motion.div
          key={school.id}
          className="absolute cursor-pointer"
          style={{ left: `${school.x}%`, top: `${school.y}%` }}
          whileHover={{ scale: 1.2 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setSelectedSchool(school)}
        >
          <motion.div
            className="w-6 h-6 bg-green-500 rounded-full shadow-lg border-2 border-white"
            animate={{
              boxShadow: [
                "0 0 0 0 rgba(16, 185, 129, 0.7)",
                "0 0 0 10px rgba(16, 185, 129, 0)",
                "0 0 0 0 rgba(16, 185, 129, 0)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
            }}
          />
        </motion.div>
      ))}

      {/* School info popup */}
      {selectedSchool && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          className="absolute top-4 right-4 bg-white rounded-xl p-4 shadow-xl border border-green-200"
        >
          <button
            onClick={() => setSelectedSchool(null)}
            className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
          <h3 className="font-bold text-green-800 mb-2">{selectedSchool.name}</h3>
          <div className="space-y-1 text-sm">
            <p className="text-blue-600">👥 {selectedSchool.students} students</p>
            <p className="text-green-600">🌱 {selectedSchool.co2Saved}kg CO₂ saved</p>
          </div>
        </motion.div>
      )}

      {/* Map title */}
      <div className="absolute bottom-4 left-4">
        <h3 className="text-lg font-bold text-green-800">Punjab Schools Network</h3>
        <p className="text-sm text-green-600">{schools.length} participating schools</p>
      </div>
    </div>
  );
}