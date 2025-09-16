import { motion, AnimatePresence } from "framer-motion";
import Layout from "../components/Layout";
import { useState, useEffect } from "react";
import { 
  BookOpen, 
  Play, 
  Users, 
  Share2, 
  Download,
  ExternalLink,
  Leaf,
  Droplets,
  Flame,
  Wind,
  AlertTriangle,
  TrendingUp,
  Heart,
  Globe,
  Lightbulb,
  Video,
  Plus,
  X,
  Eye,
  ThumbsUp,
  Clock
} from "lucide-react";

interface LearningTopic {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  hoverGradient: string;
  facts: string[];
  solutions: string[];
  impacts: string[];
  videos: VideoResource[];
  stats: { label: string; value: string; trend: string; }[];
  resources: { title: string; url: string; type: string; }[];
}

interface VideoResource {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  duration: string;
  views: string;
  uploadedBy: string;
  description: string;
  isYouTube: boolean;
}

interface CustomVideo {
  title: string;
  url: string;
  description: string;
}

export default function Learning() {
  const [selectedTopic, setSelectedTopic] = useState<string>("stubble-burning");
  const [selectedVideo, setSelectedVideo] = useState<VideoResource | null>(null);
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [showAddVideo, setShowAddVideo] = useState(false);
  const [newVideo, setNewVideo] = useState<CustomVideo>({ title: "", url: "", description: "" });
  const [customVideos, setCustomVideos] = useState<VideoResource[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Extract YouTube video ID from URL
  const getYouTubeId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  // Add custom video
  const handleAddVideo = () => {
    if (newVideo.title && newVideo.url) {
      const videoId = Date.now().toString();
      const youtubeId = getYouTubeId(newVideo.url);
      
      const customVideo: VideoResource = {
        id: videoId,
        title: newVideo.title,
        url: newVideo.url,
        thumbnail: youtubeId ? `https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg` : "/api/placeholder/320/180",
        duration: "User Added",
        views: "New",
        uploadedBy: "Community",
        description: newVideo.description,
        isYouTube: !!youtubeId
      };

      setCustomVideos([...customVideos, customVideo]);
      setNewVideo({ title: "", url: "", description: "" });
      setShowAddVideo(false);
    }
  };

  const learningTopics: LearningTopic[] = [
    {
      id: "stubble-burning",
      title: "Stubble Burning Crisis",
      description: "Understanding the environmental and health impacts of agricultural stubble burning",
      icon: <Flame className="w-8 h-8" />,
      gradient: "from-orange-500 to-red-600",
      hoverGradient: "from-orange-600 to-red-700",
      facts: [
        "Punjab produces ~20 million tonnes of stubble annually",
        "70-80% of stubble is burnt, releasing harmful pollutants",
        "37,602 farm fires recorded in 2024 Kharif season",
        "Contributes significantly to Delhi's air pollution during winter",
        "Releases CO2, CO, methane, and particulate matter",
        "Destroys beneficial soil microorganisms and nutrients"
      ],
      solutions: [
        "Happy Seeder technology for direct sowing",
        "Stubble mulching and incorporation",
        "Converting stubble to biogas and biofuel",
        "Government subsidies for straw management machines",
        "Crop residue-based paper and packaging industries",
        "Community composting programs"
      ],
      impacts: [
        "Respiratory diseases and reduced lung function",
        "Soil fertility degradation over time",
        "Air quality index reaching hazardous levels",
        "Economic losses due to health issues",
        "Reduced visibility affecting transportation",
        "Climate change acceleration"
      ],
      stats: [
        { label: "Annual Stubble Produced", value: "20M tonnes", trend: "↑" },
        { label: "Percentage Burnt", value: "70-80%", trend: "→" },
        { label: "Farm Fires 2024", value: "37,602", trend: "↓" },
        { label: "PM2.5 Increase", value: "300%", trend: "↑" }
      ],
      videos: [
        {
          id: "1",
          title: "Punjab's Stubble Burning: The Real Story",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          thumbnail: "/api/placeholder/320/180",
          duration: "12:45",
          views: "2.3M",
          uploadedBy: "Environmental India",
          description: "Deep dive into the stubble burning crisis in Punjab and its environmental impacts.",
          isYouTube: true
        },
        {
          id: "2",
          title: "Happy Seeder: Solution to Stubble Burning",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          thumbnail: "/api/placeholder/320/180",
          duration: "8:30",
          views: "890K",
          uploadedBy: "AgriTech Solutions",
          description: "Learn about the Happy Seeder technology that eliminates need for stubble burning.",
          isYouTube: true
        }
      ],
      resources: [
        { title: "Punjab Government Stubble Management Policy", url: "#", type: "PDF" },
        { title: "ICAR Guidelines on Crop Residue Management", url: "#", type: "Report" },
        { title: "Happy Seeder Subsidy Application", url: "#", type: "Form" }
      ]
    },
    {
      id: "groundwater-depletion",
      title: "Groundwater Crisis",
      description: "Understanding Punjab's groundwater depletion and sustainable water management",
      icon: <Droplets className="w-8 h-8" />,
      gradient: "from-blue-500 to-cyan-600",
      hoverGradient: "from-blue-600 to-cyan-700",
      facts: [
        "78% of Punjab blocks are over-exploited for groundwater",
        "Water extraction rate is 165% of natural recharge",
        "Average water depth now >25m (vs 7-8m in 1970s)",
        "Punjab uses 37% of India's groundwater for irrigation",
        "Water table dropping by 0.5-1 meter annually",
        "Rice-wheat cropping system consumes excessive water"
      ],
      solutions: [
        "Drip and sprinkler irrigation systems",
        "Rainwater harvesting structures",
        "Crop diversification to less water-intensive crops",
        "Micro-irrigation techniques",
        "Groundwater recharge projects",
        "Water-efficient farming practices"
      ],
      impacts: [
        "Increased farming costs due to deeper wells",
        "Reduced agricultural productivity",
        "Water quality deterioration",
        "Food security concerns",
        "Economic stress on farmers",
        "Environmental ecosystem disruption"
      ],
      stats: [
        { label: "Over-exploited Blocks", value: "78%", trend: "↑" },
        { label: "Extraction Rate", value: "165%", trend: "↑" },
        { label: "Water Depth", value: ">25m", trend: "↓" },
        { label: "Annual Drop", value: "0.5-1m", trend: "→" }
      ],
      videos: [
        {
          id: "3",
          title: "Punjab's Water Crisis: A Farmer's Perspective",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          thumbnail: "/api/placeholder/320/180",
          duration: "15:20",
          views: "1.8M",
          uploadedBy: "Water Watch India",
          description: "Documentary on groundwater depletion crisis in Punjab from farmers' viewpoint.",
          isYouTube: true
        },
        {
          id: "4",
          title: "Drip Irrigation: Water Conservation Success",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          thumbnail: "/api/placeholder/320/180",
          duration: "10:15",
          views: "650K",
          uploadedBy: "Sustainable Agriculture",
          description: "How drip irrigation technology is transforming water-efficient farming.",
          isYouTube: true
        }
      ],
      resources: [
        { title: "Central Ground Water Board Report", url: "#", type: "Report" },
        { title: "Drip Irrigation Subsidy Schemes", url: "#", type: "Information" },
        { title: "Water Conservation Best Practices", url: "#", type: "Guide" }
      ]
    },
    {
      id: "soil-degradation",
      title: "Soil Health Crisis",
      description: "Combating soil degradation and promoting sustainable agriculture",
      icon: <Leaf className="w-8 h-8" />,
      gradient: "from-green-500 to-teal-600",
      hoverGradient: "from-green-600 to-teal-700",
      facts: [
        "Continuous rice-wheat cropping degrades soil structure",
        "Excessive use of chemical fertilizers reduces soil organic matter",
        "Soil pH imbalance affects nutrient availability",
        "Micronutrient deficiencies are widespread",
        "Soil erosion leads to topsoil loss",
        "Reduced soil biodiversity affects crop productivity"
      ],
      solutions: [
        "Organic farming and natural fertilizers",
        "Crop rotation with leguminous plants",
        "Cover cropping and green manuring",
        "Soil testing and balanced fertilization",
        "Vermiculture and composting",
        "Conservation tillage practices"
      ],
      impacts: [
        "Reduced crop yields and quality",
        "Increased production costs",
        "Environmental pollution from runoff",
        "Long-term agricultural sustainability threats",
        "Farmer income reduction",
        "Food security implications"
      ],
      stats: [
        { label: "Organic Matter Loss", value: "40%", trend: "↓" },
        { label: "Fertilizer Use", value: "250kg/ha", trend: "↑" },
        { label: "Soil pH Issues", value: "60%", trend: "↑" },
        { label: "Yield Decline", value: "2%/year", trend: "↓" }
      ],
      videos: [
        {
          id: "5",
          title: "Soil Health: The Foundation of Agriculture",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          thumbnail: "/api/placeholder/320/180",
          duration: "18:45",
          views: "1.2M",
          uploadedBy: "Soil Science India",
          description: "Comprehensive guide to understanding and improving soil health in Punjab.",
          isYouTube: true
        },
        {
          id: "6",
          title: "Organic Farming Success Stories",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          thumbnail: "/api/placeholder/320/180",
          duration: "14:30",
          views: "820K",
          uploadedBy: "Organic India",
          description: "Real farmers sharing their organic farming transformation journey.",
          isYouTube: true
        }
      ],
      resources: [
        { title: "Soil Health Card Scheme", url: "#", type: "Government Scheme" },
        { title: "Organic Farming Guidelines", url: "#", type: "Manual" },
        { title: "Composting Techniques Guide", url: "#", type: "Tutorial" }
      ]
    },
    {
      id: "air-water-pollution",
      title: "Air & Water Pollution",
      description: "Understanding and combating air and water pollution challenges",
      icon: <Wind className="w-8 h-8" />,
      gradient: "from-gray-500 to-blue-600",
      hoverGradient: "from-gray-600 to-blue-700",
      facts: [
        "Punjab generates 4,376 tonnes of municipal solid waste daily",
        "Only 41% of waste is properly processed",
        "Industrial pollution affects major rivers",
        "Air quality frequently exceeds safe limits",
        "Water contamination affects drinking water sources",
        "Heavy metals found in agricultural produce"
      ],
      solutions: [
        "Waste segregation at source",
        "Industrial effluent treatment plants",
        "Air quality monitoring systems",
        "Renewable energy adoption",
        "Water treatment and recycling",
        "Public awareness campaigns"
      ],
      impacts: [
        "Respiratory diseases and health issues",
        "Contaminated food and water supplies",
        "Environmental degradation",
        "Economic losses from health costs",
        "Reduced quality of life",
        "Climate change acceleration"
      ],
      stats: [
        { label: "Daily Waste", value: "4,376 tonnes", trend: "↑" },
        { label: "Waste Processed", value: "41%", trend: "↑" },
        { label: "Air Quality Index", value: "Poor", trend: "↔" },
        { label: "Water Contamination", value: "High", trend: "↑" }
      ],
      videos: [
        {
          id: "7",
          title: "Pollution Control: Community Action",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          thumbnail: "/api/placeholder/320/180",
          duration: "16:20",
          views: "950K",
          uploadedBy: "Clean India Initiative",
          description: "How communities are taking action against air and water pollution.",
          isYouTube: true
        },
        {
          id: "8",
          title: "Waste Management Innovations",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          thumbnail: "/api/placeholder/320/180",
          duration: "11:45",
          views: "720K",
          uploadedBy: "EcoTech Solutions",
          description: "Innovative technologies and methods for effective waste management.",
          isYouTube: true
        }
      ],
      resources: [
        { title: "Pollution Control Board Guidelines", url: "#", type: "Guidelines" },
        { title: "Waste Management Rules 2016", url: "#", type: "Legal" },
        { title: "Air Quality Monitoring Data", url: "#", type: "Data" }
      ]
    },
    {
      id: "awareness-spreading",
      title: "Spreading Awareness",
      description: "Strategies and methods for environmental awareness and community engagement",
      icon: <Users className="w-8 h-8" />,
      gradient: "from-purple-500 to-pink-600",
      hoverGradient: "from-purple-600 to-pink-700",
      facts: [
        "Environmental education reaches only 30% of rural population",
        "Social media campaigns have 5x higher engagement",
        "Community leaders influence 80% more effectively",
        "Youth participation increases program success by 60%",
        "Local language content improves understanding by 40%",
        "Practical demonstrations are 3x more effective"
      ],
      solutions: [
        "School and college environmental programs",
        "Community workshops and seminars",
        "Social media awareness campaigns",
        "Street plays and cultural programs",
        "Environmental clubs and groups",
        "Government and NGO partnerships"
      ],
      impacts: [
        "Increased environmental consciousness",
        "Behavior change towards sustainability",
        "Community participation in eco-initiatives",
        "Policy support from grassroots level",
        "Intergenerational knowledge transfer",
        "Collective environmental action"
      ],
      stats: [
        { label: "Awareness Coverage", value: "30%", trend: "↑" },
        { label: "Social Media Reach", value: "5x", trend: "↑" },
        { label: "Youth Engagement", value: "60%", trend: "↑" },
        { label: "Local Content Impact", value: "40%", trend: "↑" }
      ],
      videos: [
        {
          id: "9",
          title: "Environmental Awareness: Making it Work",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          thumbnail: "/api/placeholder/320/180",
          duration: "13:15",
          views: "1.1M",
          uploadedBy: "Awareness Network",
          description: "Effective strategies for spreading environmental awareness in communities.",
          isYouTube: true
        },
        {
          id: "10",
          title: "Youth Leading Environmental Change",
          url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
          thumbnail: "/api/placeholder/320/180",
          duration: "9:40",
          views: "580K",
          uploadedBy: "Youth Climate Action",
          description: "Inspiring stories of young environmental activists making a difference.",
          isYouTube: true
        }
      ],
      resources: [
        { title: "Community Engagement Toolkit", url: "#", type: "Toolkit" },
        { title: "Environmental Education Curriculum", url: "#", type: "Educational" },
        { title: "Awareness Campaign Templates", url: "#", type: "Templates" }
      ]
    }
  ];

  const currentTopic = learningTopics.find(topic => topic.id === selectedTopic)!;
  const allVideos = [...currentTopic.videos, ...customVideos];
  const filteredVideos = allVideos.filter(video => 
    video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    video.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-white">
        {/* Header Section */}
        <motion.div 
          className="pt-20 pb-8 px-4 text-center"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-3 bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 mb-6 shadow-lg"
            whileHover={{ scale: 1.05 }}
          >
            <BookOpen className="w-6 h-6 text-green-600" />
            <span className="text-gray-800 font-semibold">Environmental Learning Hub</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Learn. Act. Transform.
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Master environmental challenges through comprehensive learning modules, expert insights, and community-driven content
          </p>
        </motion.div>

        {/* Topic Navigation */}
        <motion.div 
          className="px-4 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {learningTopics.map((topic) => (
                <motion.button
                  key={topic.id}
                  onClick={() => setSelectedTopic(topic.id)}
                  className={`relative group p-4 rounded-2xl transition-all duration-300 ${
                    selectedTopic === topic.id 
                      ? `bg-gradient-to-r ${topic.gradient} text-white shadow-lg` 
                      : 'bg-white/80 backdrop-blur-sm text-gray-700 hover:shadow-lg'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="flex items-center gap-3">
                    {topic.icon}
                    <span className="font-semibold">{topic.title}</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 pb-16">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedTopic}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* Topic Header */}
              <div className={`bg-gradient-to-r ${currentTopic.gradient} rounded-3xl p-8 text-white relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    {currentTopic.icon}
                    <h2 className="text-3xl font-bold">{currentTopic.title}</h2>
                  </div>
                  <p className="text-lg opacity-90 mb-6">{currentTopic.description}</p>
                  
                  {/* Quick Stats */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {currentTopic.stats.map((stat, index) => (
                      <div key={index} className="bg-white/20 rounded-xl p-4 backdrop-blur-sm">
                        <div className="text-2xl font-bold mb-1">{stat.value}</div>
                        <div className="text-sm opacity-90">{stat.label}</div>
                        <div className="text-xs mt-1">{stat.trend}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Content Grid */}
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column - Facts & Solutions */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Key Facts */}
                  <motion.div 
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <AlertTriangle className="w-6 h-6 text-orange-500" />
                      <h3 className="text-xl font-bold text-gray-800">Key Facts & Statistics</h3>
                    </div>
                    <div className="grid gap-3">
                      {currentTopic.facts.map((fact, index) => (
                        <motion.div
                          key={index}
                          className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 + index * 0.1 }}
                        >
                          <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{fact}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Solutions */}
                  <motion.div 
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Lightbulb className="w-6 h-6 text-green-500" />
                      <h3 className="text-xl font-bold text-gray-800">Solutions & Actions</h3>
                    </div>
                    <div className="grid gap-3">
                      {currentTopic.solutions.map((solution, index) => (
                        <motion.div
                          key={index}
                          className="flex items-start gap-3 p-3 bg-green-50 rounded-lg"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + index * 0.1 }}
                        >
                          <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{solution}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  {/* Impacts */}
                  <motion.div 
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <TrendingUp className="w-6 h-6 text-red-500" />
                      <h3 className="text-xl font-bold text-gray-800">Environmental & Social Impacts</h3>
                    </div>
                    <div className="grid gap-3">
                      {currentTopic.impacts.map((impact, index) => (
                        <motion.div
                          key={index}
                          className="flex items-start gap-3 p-3 bg-red-50 rounded-lg"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + index * 0.1 }}
                        >
                          <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{impact}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Right Column - Resources */}
                <div className="space-y-6">
                  {/* Learning Resources */}
                  <motion.div 
                    className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Download className="w-6 h-6 text-blue-500" />
                      <h3 className="text-xl font-bold text-gray-800">Learning Resources</h3>
                    </div>
                    <div className="space-y-3">
                      {currentTopic.resources.map((resource, index) => (
                        <motion.a
                          key={index}
                          href={resource.url}
                          className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors group"
                          whileHover={{ scale: 1.02 }}
                        >
                          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <ExternalLink className="w-4 h-4 text-white" />
                          </div>
                          <div className="flex-grow">
                            <div className="font-medium text-gray-800">{resource.title}</div>
                            <div className="text-sm text-gray-600">{resource.type}</div>
                          </div>
                        </motion.a>
                      ))}
                    </div>
                  </motion.div>

                  {/* Call to Action */}
                  <motion.div 
                    className={`bg-gradient-to-r ${currentTopic.gradient} rounded-2xl p-6 text-white shadow-lg`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <Heart className="w-6 h-6" />
                      <h3 className="text-xl font-bold">Take Action Today!</h3>
                    </div>
                    <p className="text-sm opacity-90 mb-4">
                      Join thousands of students making a difference. Start with small actions and create lasting environmental impact.
                    </p>
                    <div className="flex gap-2">
                      <motion.button 
                        className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Share2 className="w-4 h-4 inline mr-2" />
                        Share Knowledge
                      </motion.button>
                      <motion.button 
                        className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Globe className="w-4 h-4 inline mr-2" />
                        Join Community
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Video Learning Section */}
              <motion.div 
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Video className="w-6 h-6 text-purple-500" />
                    <h3 className="text-2xl font-bold text-gray-800">Video Learning Resources</h3>
                  </div>
                  <motion.button
                    onClick={() => setShowAddVideo(true)}
                    className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:shadow-lg transition-shadow"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Plus className="w-4 h-4" />
                    Add Video
                  </motion.button>
                </div>

                {/* Search Bar */}
                <div className="mb-6">
                  <input
                    type="text"
                    placeholder="Search videos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Video Grid */}
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredVideos.map((video) => (
                    <motion.div
                      key={video.id}
                      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                      onClick={() => {
                        setSelectedVideo(video);
                        setShowVideoModal(true);
                      }}
                      whileHover={{ scale: 1.02 }}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      <div className="relative">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-40 object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-all flex items-center justify-center group">
                          <Play className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs">
                          {video.duration}
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="font-semibold text-gray-800 mb-2 line-clamp-2">{video.title}</h4>
                        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{video.description}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {video.views}
                          </span>
                          <span>{video.uploadedBy}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Add Video Modal */}
        <AnimatePresence>
          {showAddVideo && (
            <motion.div
              className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white rounded-2xl p-6 max-w-md w-full"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">Add Video Resource</h3>
                  <button
                    onClick={() => setShowAddVideo(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Video Title"
                    value={newVideo.title}
                    onChange={(e) => setNewVideo({...newVideo, title: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="url"
                    placeholder="YouTube Video URL"
                    value={newVideo.url}
                    onChange={(e) => setNewVideo({...newVideo, url: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <textarea
                    placeholder="Video Description"
                    value={newVideo.description}
                    onChange={(e) => setNewVideo({...newVideo, description: e.target.value})}
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-purple-500 h-20 resize-none"
                  />
                  <div className="flex gap-3">
                    <motion.button
                      onClick={() => setShowAddVideo(false)}
                      className="flex-1 py-2 px-4 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      onClick={handleAddVideo}
                      className="flex-1 py-2 px-4 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:shadow-lg transition-shadow"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      Add Video
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Video Player Modal */}
        <AnimatePresence>
          {showVideoModal && selectedVideo && (
            <motion.div
              className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="bg-white rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-auto"
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">{selectedVideo.title}</h3>
                  <button
                    onClick={() => {
                      setShowVideoModal(false);
                      setSelectedVideo(null);
                    }}
                    className="p-2 hover:bg-gray-100 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                <div className="aspect-video mb-4 bg-gray-100 rounded-lg flex items-center justify-center">
                  {selectedVideo.isYouTube ? (
                    <div className="text-center space-y-2">
                      <Play className="w-16 h-16 text-gray-400 mx-auto" />
                      <p className="text-gray-600">Click to watch on YouTube</p>
                      <motion.a
                        href={selectedVideo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition-colors"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Watch on YouTube
                      </motion.a>
                    </div>
                  ) : (
                    <iframe
                      src={selectedVideo.url}
                      className="w-full h-full rounded-lg"
                      allowFullScreen
                    />
                  )}
                </div>
                <div className="space-y-2">
                  <p className="text-gray-700">{selectedVideo.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {selectedVideo.views} views
                    </span>
                    <span>By {selectedVideo.uploadedBy}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {selectedVideo.duration}
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}