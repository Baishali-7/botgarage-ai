import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Mock data - replace with your actual data
const readinessQuestions = [
  "Do you have clearly defined business objectives for your bot?",
  "Do you have access to quality training data?",
  "Do you have a dedicated technical team for implementation?",
  "Have you identified specific success metrics (KPIs)?",
  "Do you have a budget allocated for ongoing maintenance?",
  "Have you considered compliance and security requirements?",
  "Do you have an integration strategy with existing systems?",
];

const calculateReadiness = (answers) => {
  const score = Math.round(
    (answers.filter((a) => a).length / answers.length) * 100
  );

  let tier = "Low";
  if (score >= 80) tier = "Expert";
  else if (score >= 60) tier = "High";
  else if (score >= 40) tier = "Moderate";

  const recommendations = {
    Low: "Your organization needs foundational preparation before proceeding.",
    Moderate: "You have basic readiness, but several areas need attention.",
    High: "You're well-prepared! Focus on the areas below for optimization.",
    Expert: "Excellent readiness! You're ready to move forward confidently.",
  };

  const nextSteps = {
    Low: [
      "Define clear business objectives and success metrics",
      "Start collecting and labeling training data",
      "Assess technical resource requirements",
      "Review compliance and security frameworks",
    ],
    Moderate: [
      "Strengthen your data quality and quantity",
      "Build a detailed integration roadmap",
      "Define pilot scope and success criteria",
      "Allocate budget for unexpected challenges",
    ],
    High: [
      "Finalize technical architecture design",
      "Begin proof-of-concept development",
      "Establish monitoring and feedback loops",
      "Prepare change management strategy",
    ],
    Expert: [
      "Launch pilot program with select users",
      "Scale based on initial feedback",
      "Explore advanced features and capabilities",
      "Share learnings across organization",
    ],
  };

  return {
    score,
    tier,
    recommendation: recommendations[tier],
    nextSteps: nextSteps[tier],
  };
};

const QuestionCard = ({ question, index, answer, onAnswer, isActive }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`relative p-6 rounded-xl border transition-all ${
        isActive
          ? "bg-gradient-to-r from-purple-600/10 to-blue-600/10 border-purple-500/50 shadow-lg shadow-purple-500/10"
          : answer !== null
          ? "bg-gray-800/30 border-gray-700"
          : "bg-gray-800/20 border-gray-700/50 hover:border-gray-600"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <span
            className={`flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold shrink-0 ${
              answer !== null
                ? answer
                  ? "bg-green-500/20 text-green-400 border border-green-500/30"
                  : "bg-red-500/20 text-red-400 border border-red-500/30"
                : "bg-gray-700 text-gray-400"
            }`}
          >
            {index + 1}
          </span>
          <p className="text-sm text-gray-300 leading-relaxed">{question}</p>
        </div>

        <div className="flex gap-2 shrink-0">
          {[
            { value: true, label: "Yes", color: "green" },
            { value: false, label: "No", color: "red" },
          ].map((option) => (
            <motion.button
              key={option.label}
              onClick={() => onAnswer(index, option.value)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`relative px-4 py-2 rounded-lg text-xs font-semibold transition-all overflow-hidden ${
                answer === option.value
                  ? option.value
                    ? "bg-gradient-to-r from-green-600 to-emerald-600 text-white shadow-lg shadow-green-500/25"
                    : "bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-500/25"
                  : "bg-gray-700/50 text-gray-400 hover:text-white border border-gray-600 hover:border-gray-500"
              }`}
            >
              <span className="relative z-10">{option.label}</span>
              {answer === option.value && (
                <motion.div
                  layoutId="activePill"
                  className="absolute inset-0 bg-white/10"
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Answer indicator */}
      {answer !== null && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -right-1 -top-1 w-3 h-3"
        >
          <span
            className={`absolute inset-0 rounded-full ${
              answer ? "bg-green-500" : "bg-red-500"
            }`}
          />
          <span
            className={`absolute inset-0 rounded-full ${
              answer ? "bg-green-500" : "bg-red-500"
            } animate-ping opacity-75`}
          />
        </motion.div>
      )}
    </motion.div>
  );
};

const ReadinessAssessment = () => {
  const [answers, setAnswers] = useState(
    new Array(readinessQuestions.length).fill(null)
  );
  const [result, setResult] = useState(null);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAnswer = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
    setActiveQuestion(null);
  };

  const allAnswered = answers.every((a) => a !== null);
  const answeredCount = answers.filter((a) => a !== null).length;
  const progress = (answeredCount / answers.length) * 100;

  const handleSubmit = async () => {
    if (!allAnswered) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setResult(calculateReadiness(answers));
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setAnswers(new Array(readinessQuestions.length).fill(null));
    setResult(null);
  };

  const getScoreColor = (score) => {
    if (score >= 80) return "from-green-500 to-emerald-500";
    if (score >= 60) return "from-blue-500 to-cyan-500";
    if (score >= 40) return "from-yellow-500 to-amber-500";
    return "from-red-500 to-rose-500";
  };

  return (
    <section
      id="readiness"
      className="py-24 px-4 sm:px-6 bg-gradient-to-b from-gray-900 to-gray-800 min-h-screen relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-0 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative">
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
            READINESS ANALYZER
          </div>

          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Bot Readiness
            </span>
            <br />
            <span className="text-white">Assessment</span>
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Answer 7 quick questions to evaluate your organization's readiness
            for AI bot implementation.
          </p>
        </motion.div>

        {/* Progress bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-400">Assessment Progress</span>
            <span className="text-white font-medium">
              {answeredCount}/{answers.length} questions
            </span>
          </div>
          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
            />
          </div>
        </motion.div>

        {/* Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3 mb-8"
        >
          {readinessQuestions.map((q, i) => (
            <QuestionCard
              key={i}
              question={q}
              index={i}
              answer={answers[i]}
              onAnswer={handleAnswer}
              isActive={activeQuestion === i}
            />
          ))}
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex gap-3"
        >
          <motion.button
            onClick={handleSubmit}
            disabled={!allAnswered || isSubmitting}
            whileHover={{ scale: allAnswered && !isSubmitting ? 1.02 : 1 }}
            whileTap={{ scale: allAnswered && !isSubmitting ? 0.98 : 1 }}
            className={`flex-1 py-4 px-6 rounded-xl font-semibold text-white transition-all relative overflow-hidden ${
              allAnswered && !isSubmitting
                ? "bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 hover:from-purple-700 hover:via-blue-700 hover:to-cyan-700 shadow-lg shadow-blue-500/25"
                : "bg-gray-700 cursor-not-allowed opacity-50"
            }`}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Analyzing Responses...</span>
              </div>
            ) : (
              "Calculate Readiness Score"
            )}
          </motion.button>

          {answers.some((a) => a !== null) && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={handleReset}
              className="px-6 py-4 rounded-xl bg-gray-700/50 border border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white transition-all"
            >
              Reset
            </motion.button>
          )}
        </motion.div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mt-12"
            >
              {/* Score card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-2xl p-8 relative overflow-hidden"
              >
                <div
                  className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-r ${getScoreColor(
                    result.score
                  )} opacity-10 rounded-full blur-3xl`}
                />

                <div className="relative grid md:grid-cols-2 gap-8 items-center">
                  {/* Score gauge */}
                  <div className="flex justify-center">
                    <div className="relative w-48 h-48">
                      {/* Background circle */}
                      <svg
                        className="w-full h-full -rotate-90"
                        viewBox="0 0 120 120"
                      >
                        <circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="none"
                          stroke="#374151"
                          strokeWidth="8"
                        />
                        {/* Progress circle */}
                        <motion.circle
                          cx="60"
                          cy="60"
                          r="50"
                          fill="none"
                          stroke={`url(#gradient-${result.tier})`}
                          strokeWidth="8"
                          strokeLinecap="round"
                          strokeDasharray="314"
                          initial={{ strokeDashoffset: 314 }}
                          animate={{
                            strokeDashoffset: 314 - (result.score / 100) * 314,
                          }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                        />
                        <defs>
                          <linearGradient
                            id={`gradient-${result.tier}`}
                            x1="0%"
                            y1="0%"
                            x2="100%"
                            y2="0%"
                          >
                            <stop offset="0%" stopColor="#a855f7" />
                            <stop offset="100%" stopColor="#3b82f6" />
                          </linearGradient>
                        </defs>
                      </svg>

                      {/* Score text */}
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <motion.span
                          initial={{ opacity: 0, scale: 0.5 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.5 }}
                          className="text-4xl font-bold text-white"
                        >
                          {result.score}%
                        </motion.span>
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.7 }}
                          className={`text-sm font-semibold px-3 py-1 rounded-full ${
                            result.tier === "Expert"
                              ? "bg-green-500/20 text-green-400"
                              : result.tier === "High"
                              ? "bg-blue-500/20 text-blue-400"
                              : result.tier === "Moderate"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {result.tier} Readiness
                        </motion.span>
                      </div>
                    </div>
                  </div>

                  {/* Recommendation */}
                  <div className="space-y-4">
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <h3 className="text-lg font-semibold text-white mb-2">
                        Assessment Summary
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {result.recommendation}
                      </p>
                    </motion.div>

                    {/* Quick stats */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="flex gap-4 pt-2"
                    >
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 mb-1">
                          Yes Answers
                        </div>
                        <div className="text-xl font-bold text-green-400">
                          {answers.filter((a) => a).length}
                          <span className="text-sm text-gray-500 ml-1">/7</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-gray-500 mb-1">
                          No Answers
                        </div>
                        <div className="text-xl font-bold text-red-400">
                          {answers.filter((a) => !a).length}
                          <span className="text-sm text-gray-500 ml-1">/7</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </motion.div>

              {/* Next Steps */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="mt-6 bg-gray-800/30 backdrop-blur-xl border border-gray-700 rounded-xl p-6"
              >
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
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
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                    />
                  </svg>
                  Recommended Next Steps
                </h3>

                <div className="grid sm:grid-cols-2 gap-3">
                  {result.nextSteps.map((step, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-start gap-2 p-3 rounded-lg bg-gray-700/20 border border-gray-700 hover:border-purple-500/30 transition-all group"
                    >
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-purple-500/20 text-purple-400 text-xs font-bold shrink-0 group-hover:scale-110 transition-transform">
                        {index + 1}
                      </span>
                      <span className="text-sm text-gray-300">{step}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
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
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  Download Report
                </button>
                <button className="px-6 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-gray-300 font-semibold hover:bg-gray-700 hover:text-white transition-all flex items-center gap-2">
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
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  Email Results
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ReadinessAssessment;
