import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Mock data - replace with your actual data
const industries = [
  "Healthcare",
  "Finance",
  "E-commerce",
  "Education",
  "Manufacturing",
];
const useCases = [
  "Customer Support",
  "Lead Generation",
  "Data Analysis",
  "Automation",
  "Content Creation",
];
const budgetRanges = [
  "Small (<$5k)",
  "Medium ($5k-$20k)",
  "Large ($20k-$100k)",
  "Enterprise ($100k+)",
];
const deploymentTypes = ["Cloud", "On-premise", "Hybrid", "Edge"];

// Mock generate function - replace with your actual implementation
const generateStack = (industry, useCase, budget, deployment) => {
  return {
    botType: "Conversational AI Assistant",
    architectureLayers: [
      "Frontend: React Chat Interface",
      "NLP Layer: Custom-trained Model",
      "Business Logic: Node.js Microservices",
      "Data Layer: PostgreSQL + Redis",
      "Integration Layer: REST APIs",
    ],
    costTier: "$15,000 - $25,000",
    integrations: ["Slack", "Salesforce", "Zendesk", "Shopify"],
    risks: ["Data privacy compliance required", "High traffic scaling needed"],
  };
};

const Selector = ({ label, options, value, onChange }) => (
  <div className="space-y-2">
    <label className="block text-xs font-mono text-gray-500 uppercase tracking-wider">
      {label}
    </label>
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt}
          onClick={() => onChange(opt)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
            value === opt
              ? "bg-gradient-to-r from-purple-600/20 to-blue-600/20 border-purple-500 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
              : "bg-gray-800/50 border-gray-700 text-gray-400 hover:text-white hover:border-gray-600 hover:bg-gray-800/80"
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  </div>
);

const BotStackBuilder = () => {
  const [industry, setIndustry] = useState("");
  const [useCase, setUseCase] = useState("");
  const [budget, setBudget] = useState("");
  const [deployment, setDeployment] = useState("");
  const [result, setResult] = useState(null);

  const isComplete = industry && useCase && budget && deployment;

  const handleGenerate = () => {
    if (isComplete) {
      setResult(generateStack(industry, useCase, budget, deployment));
    }
  };

  return (
    <section
      id="builder"
      className="py-20 px-4 sm:px-6 bg-gradient-to-b from-gray-900 to-gray-800"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3">
            Bot Stack Builder
          </h2>
          <p className="text-gray-400 text-lg">
            Configure your requirements. Get an instant architecture
            recommendation.
          </p>
        </div>

        {/* Selection Panel */}
        <div className="relative">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-600/20 rounded-2xl blur-xl"></div>

          <div className="relative bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-2xl p-6 sm:p-8 space-y-6">
            <Selector
              label="Industry"
              options={industries}
              value={industry}
              onChange={setIndustry}
            />
            <Selector
              label="Use Case"
              options={useCases}
              value={useCase}
              onChange={setUseCase}
            />
            <Selector
              label="Budget Range"
              options={budgetRanges}
              value={budget}
              onChange={setBudget}
            />
            <Selector
              label="Deployment Type"
              options={deploymentTypes}
              value={deployment}
              onChange={setDeployment}
            />

            <button
              onClick={handleGenerate}
              disabled={!isComplete}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-white transition-all ${
                isComplete
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-purple-500/25 transform hover:scale-[1.02]"
                  : "bg-gray-700 cursor-not-allowed opacity-50"
              }`}
            >
              Generate Architecture
            </button>
          </div>
        </div>

        {/* Results */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-8 grid md:grid-cols-2 gap-6"
            >
              {/* Bot Type */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-colors"
              >
                <div className="flex items-center gap-2 mb-4">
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
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                  <h3 className="font-semibold text-white">
                    Recommended: {result.botType}
                  </h3>
                </div>
                <div className="space-y-2">
                  {result.architectureLayers.map((layer, index) => (
                    <motion.div
                      key={layer}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.1 }}
                      className="flex items-center gap-2 text-sm text-gray-300"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-400 to-blue-400" />
                      {layer}
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Cost */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-colors"
              >
                <div className="flex items-center gap-2 mb-4">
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
                      d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <h3 className="font-semibold text-white">Estimated Cost</h3>
                </div>
                <p className="text-3xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  {result.costTier}
                </p>
              </motion.div>

              {/* Integrations */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-colors"
              >
                <div className="flex items-center gap-2 mb-4">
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
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                  <h3 className="font-semibold text-white">Integrations</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.integrations.map((i, index) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="px-3 py-1.5 rounded-lg bg-gray-700/50 text-xs font-mono text-gray-300 border border-gray-600"
                    >
                      {i}
                    </motion.span>
                  ))}
                </div>
              </motion.div>

              {/* Risks */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-xl p-6 hover:border-purple-500/50 transition-colors"
              >
                <div className="flex items-center gap-2 mb-4">
                  <svg
                    className="w-5 h-5 text-red-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                  <h3 className="font-semibold text-white">Risk Factors</h3>
                </div>
                {result.risks.length > 0 ? (
                  <ul className="space-y-2">
                    {result.risks.map((r, index) => (
                      <motion.li
                        key={r}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 + index * 0.1 }}
                        className="text-sm text-gray-400 flex items-start gap-2"
                      >
                        <span className="text-red-400 mt-0.5">•</span>
                        {r}
                      </motion.li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-gray-400 flex items-center gap-2">
                    <svg
                      className="w-4 h-4 text-green-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    Low risk profile
                  </p>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BotStackBuilder;
