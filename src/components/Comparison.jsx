import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Mock data - replace with your actual data
const comparisonData = [
  {
    feature: "Decision Making",
    ruleBased: "Exact rule matching",
    aiLLM: "Probabilistic reasoning",
    hybrid: "Rules + AI fallback",
    agent: "Autonomous planning",
  },
  {
    feature: "Training Required",
    ruleBased: "None",
    aiLLM: "Large datasets",
    hybrid: "Moderate data",
    agent: "Continuous learning",
  },
  {
    feature: "Flexibility",
    ruleBased: "Limited to rules",
    aiLLM: "Highly flexible",
    hybrid: "Balanced",
    agent: "Extremely adaptive",
  },
  {
    feature: "Cost",
    ruleBased: "Low",
    aiLLM: "High",
    hybrid: "Medium",
    agent: "Variable",
  },
  {
    feature: "Best For",
    ruleBased: "Simple workflows",
    aiLLM: "Conversation",
    hybrid: "Complex tasks",
    agent: "Multi-step goals",
  },
  {
    feature: "Implementation Time",
    ruleBased: "Days",
    aiLLM: "Weeks",
    hybrid: "2-3 weeks",
    agent: "Months",
  },
  {
    feature: "Maintenance",
    ruleBased: "Low",
    aiLLM: "High",
    hybrid: "Medium",
    agent: "Continuous",
  },
  {
    feature: "Explainability",
    ruleBased: "High",
    aiLLM: "Low",
    hybrid: "Medium",
    agent: "Complex",
  },
];

const botTypes = [
  {
    id: "ruleBased",
    label: "Rule-Based",
    icon: "⚙️",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "aiLLM",
    label: "AI LLM",
    icon: "🧠",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "hybrid",
    label: "Hybrid",
    icon: "🔄",
    color: "from-green-500 to-emerald-500",
  },
  {
    id: "agent",
    label: "Agent",
    icon: "🤖",
    color: "from-orange-500 to-amber-500",
  },
];

const BotComparison = () => {
  const [selectedRow, setSelectedRow] = useState(null);
  const [hoveredCol, setHoveredCol] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });

  const handleSort = (feature) => {
    let direction = "ascending";
    if (sortConfig.key === feature && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key: feature, direction });
  };

  const getSortedData = () => {
    if (!sortConfig.key) return comparisonData;

    return [...comparisonData].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === "ascending" ? -1 : 1;
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === "ascending" ? 1 : -1;
      }
      return 0;
    });
  };

  const getCellStyle = (colIndex) => {
    if (hoveredCol === colIndex) {
      return "bg-gradient-to-r from-purple-600/20 to-blue-600/20";
    }
    return "";
  };

  const getScoreForType = (feature, type) => {
    // This is just for visual indicators - you can adjust based on actual data
    const scores = {
      ruleBased: {
        "Decision Making": 3,
        Flexibility: 2,
        Cost: 5,
        "Implementation Time": 5,
        Maintenance: 5,
        Explainability: 5,
      },
      aiLLM: {
        "Decision Making": 5,
        Flexibility: 5,
        Cost: 2,
        "Implementation Time": 2,
        Maintenance: 2,
        Explainability: 2,
      },
      hybrid: {
        "Decision Making": 4,
        Flexibility: 4,
        Cost: 3,
        "Implementation Time": 3,
        Maintenance: 3,
        Explainability: 3,
      },
      agent: {
        "Decision Making": 5,
        Flexibility: 5,
        Cost: 3,
        "Implementation Time": 1,
        Maintenance: 2,
        Explainability: 2,
      },
    };
    return scores[type]?.[feature] || 3;
  };

  return (
    <section
      id="comparison"
      className="py-24 px-4 sm:px-6 bg-gradient-to-b from-gray-900 to-gray-800 min-h-screen relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700 text-xs font-mono text-gray-400 mb-6 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            BOT COMPARISON ENGINE
          </div>

          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Compare Bot
            </span>
            <br />
            <span className="text-white">Architectures</span>
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Side-by-side analysis of every bot architecture. Find the perfect
            fit for your specific use case.
          </p>
        </motion.div>

        {/* Bot Type Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-8"
        >
          {botTypes.map((type) => (
            <motion.div
              key={type.id}
              whileHover={{ scale: 1.05, y: -2 }}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r ${type.color} bg-opacity-10 border border-gray-700`}
            >
              <span className="text-xl">{type.icon}</span>
              <span className="text-sm font-medium text-white">
                {type.label}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-600/20 rounded-2xl blur-2xl" />

          <div className="relative bg-gray-800/40 backdrop-blur-xl border border-gray-700 rounded-2xl overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-5 gap-4 p-6 border-b border-gray-700 bg-gray-900/50">
              <div className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                Feature
              </div>
              {botTypes.map((type, index) => (
                <motion.div
                  key={type.id}
                  onHoverStart={() => setHoveredCol(index + 1)}
                  onHoverEnd={() => setHoveredCol(null)}
                  className={`text-xs font-mono uppercase tracking-wider transition-all ${
                    hoveredCol === index + 1 ? "text-white" : "text-gray-400"
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{type.icon}</span>
                    <span
                      className={`bg-gradient-to-r ${type.color} bg-clip-text text-transparent font-bold`}
                    >
                      {type.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Table Body */}
            <div className="divide-y divide-gray-700">
              {getSortedData().map((row, rowIndex) => (
                <motion.div
                  key={row.feature}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: rowIndex * 0.05 }}
                  onClick={() =>
                    setSelectedRow(selectedRow === rowIndex ? null : rowIndex)
                  }
                  className={`grid grid-cols-5 gap-4 p-4 cursor-pointer transition-all ${
                    selectedRow === rowIndex
                      ? "bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-600/20 border-l-4 border-l-purple-500"
                      : "hover:bg-gray-700/30"
                  }`}
                >
                  {/* Feature Column */}
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white">
                      {row.feature}
                    </span>
                    {sortConfig.key === row.feature && (
                      <span className="text-xs text-gray-400">
                        {sortConfig.direction === "ascending" ? "↑" : "↓"}
                      </span>
                    )}
                  </div>

                  {/* Bot Type Columns */}
                  {["ruleBased", "aiLLM", "hybrid", "agent"].map(
                    (type, colIndex) => (
                      <motion.div
                        key={type}
                        onHoverStart={() => setHoveredCol(colIndex + 1)}
                        onHoverEnd={() => setHoveredCol(null)}
                        className={`relative p-2 rounded-lg transition-all ${getCellStyle(
                          colIndex + 1
                        )}`}
                      >
                        <div className="text-sm text-gray-300">{row[type]}</div>

                        {/* Visual indicator */}
                        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gray-600 to-transparent" />

                        {/* Score dots for visual comparison */}
                        <div className="flex gap-1 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <div
                              key={i}
                              className={`w-1 h-1 rounded-full transition-all ${
                                i < getScoreForType(row.feature, type)
                                  ? `bg-gradient-to-r ${botTypes[colIndex].color}`
                                  : "bg-gray-600"
                              }`}
                            />
                          ))}
                        </div>

                        {/* Hover effect */}
                        {hoveredCol === colIndex + 1 && (
                          <motion.div
                            layoutId="hoverGlow"
                            className="absolute inset-0 bg-white/5 rounded-lg"
                            initial={false}
                            transition={{ type: "spring", bounce: 0.2 }}
                          />
                        )}
                      </motion.div>
                    )
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Insights Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 p-6 bg-gradient-to-r from-purple-600/10 via-blue-600/10 to-cyan-600/10 border border-gray-700 rounded-xl"
        >
          <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <svg
              className="w-5 h-5 text-purple-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            Quick Insights
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="flex items-start gap-2">
              <span className="text-purple-400 mt-1">•</span>
              <span className="text-sm text-gray-300">
                Rule-based bots are fastest to deploy but least flexible
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-blue-400 mt-1">•</span>
              <span className="text-sm text-gray-300">
                AI LLM offers highest flexibility but requires most data
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-cyan-400 mt-1">•</span>
              <span className="text-sm text-gray-300">
                Hybrid approach balances complexity with capability
              </span>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex justify-center gap-4 mt-8"
        >
          <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl text-white font-semibold hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-purple-500/25 flex items-center gap-2">
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
              />
            </svg>
            Download Comparison
          </button>
          <button
            onClick={() =>
              setSortConfig({ key: "feature", direction: "ascending" })
            }
            className="px-6 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-gray-300 font-semibold hover:bg-gray-700 hover:text-white transition-all flex items-center gap-2"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
              />
            </svg>
            Sort Features
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default BotComparison;
