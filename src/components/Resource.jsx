import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const checklistData = {
  deployment: {
    title: "Bot Deployment Checklist",
    icon: "📋",
    items: [
      "Define bot scope and conversation boundaries",
      "Map all required API integrations",
      "Design fallback and error handling flows",
      "Implement rate limiting and abuse prevention",
      "Set up logging, monitoring, and alerting",
      "Conduct load testing under expected traffic",
      "Configure rollback and version control",
      "Document API contracts and data schemas",
      "Set up CI/CD pipeline for bot updates",
      "Plan user feedback collection mechanism",
    ],
  },
  compliance: {
    title: "Compliance Checklist",
    icon: "🛡️",
    items: [
      "Identify applicable regulations (GDPR, HIPAA, SOC2)",
      "Implement data encryption at rest and in transit",
      "Set up audit logging for all bot interactions",
      "Define data retention and deletion policies",
      "Ensure PII handling follows compliance standards",
      "Document consent collection mechanisms",
      "Establish incident response procedures",
      "Schedule regular compliance audits",
    ],
  },
  prompt: {
    title: "Prompt Engineering Cheat Sheet",
    icon: "⚡",
    items: [
      "Use system prompts to define bot persona and boundaries",
      "Include few-shot examples for consistent output format",
      "Add guardrails: 'Do not discuss topics outside...'",
      "Use temperature 0.1–0.3 for factual tasks, 0.7+ for creative",
      "Chain prompts for multi-step reasoning",
      "Include output format instructions (JSON, markdown, etc.)",
      "Test with adversarial inputs before production",
      "Version control your prompts alongside code",
    ],
  },
  api: {
    title: "API Integration Template",
    icon: "🔌",
    items: [
      "Define RESTful endpoints with OpenAPI spec",
      "Implement webhook handlers for async events",
      "Add request validation and sanitization",
      "Set up retry logic with exponential backoff",
      "Configure CORS and authentication headers",
      "Add request/response logging middleware",
      "Implement circuit breaker pattern",
      "Document rate limits and error codes",
    ],
  },
};

const ResourcesSection = () => {
  const [activeList, setActiveList] = useState("deployment");
  const [checked, setChecked] = useState({});
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const toggle = (key, index) => {
    setChecked((prev) => {
      const set = new Set(prev[key] || []);
      set.has(index) ? set.delete(index) : set.add(index);
      return { ...prev, [key]: set };
    });
  };

  const handleContactChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send the form data to your backend
    console.log("Form submitted:", contactForm);
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
    setContactForm({ name: "", email: "", company: "", message: "" });
  };

  const current = checklistData[activeList];
  const checkedSet = checked[activeList] || new Set();
  const progress = Math.round((checkedSet.size / current.items.length) * 100);

  return (
    <section
      id="resources"
      className="py-24 px-4 sm:px-6 bg-gradient-to-b from-gray-900 to-gray-800 min-h-screen"
    >
      <div className="max-w-6xl mx-auto">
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
            RESOURCE CENTER
          </div>

          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              Practical
            </span>
            <br />
            <span className="text-white">Resources & Tools</span>
          </h2>

          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Interactive checklists, templates, and expert guidance for your bot
            project.
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Checklists */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-wrap gap-2"
            >
              {Object.entries(checklistData).map(([key, data]) => (
                <motion.button
                  key={key}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveList(key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeList === key
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/25"
                      : "bg-gray-800/50 border border-gray-700 text-gray-400 hover:text-white hover:border-gray-600"
                  }`}
                >
                  <span>{data.icon}</span>
                  {data.title
                    .replace(" Checklist", "")
                    .replace(" Cheat Sheet", "")
                    .replace(" Template", "")}
                </motion.button>
              ))}
            </motion.div>

            {/* Checklist Card */}
            <motion.div
              key={activeList}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gray-800/50 backdrop-blur-xl border border-gray-700 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                  <span>{checklistData[activeList].icon}</span>
                  {current.title}
                </h3>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono text-purple-400 bg-purple-500/10 px-2 py-1 rounded-full">
                    {progress}% complete
                  </span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-gray-700 rounded-full mb-6 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              {/* Items */}
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-600">
                {current.items.map((item, i) => {
                  const done = checkedSet.has(i);
                  return (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => toggle(activeList, i)}
                      className="flex items-start gap-3 w-full text-left group p-2 rounded-lg hover:bg-gray-700/30 transition-colors"
                    >
                      <span
                        className={`text-lg shrink-0 ${
                          done
                            ? "text-green-500"
                            : "text-gray-500 group-hover:text-gray-400"
                        }`}
                      >
                        {done ? "✅" : "○"}
                      </span>
                      <span
                        className={`text-sm transition-colors ${
                          done ? "text-gray-500 line-through" : "text-gray-300"
                        }`}
                      >
                        {item}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* Actions */}
              <div className="mt-6 pt-4 border-t border-gray-700 flex justify-between items-center">
                <span className="text-xs text-gray-500">
                  {checkedSet.size} of {current.items.length} completed
                </span>
                <button
                  onClick={() =>
                    setChecked({ ...checked, [activeList]: new Set() })
                  }
                  className="text-xs text-gray-400 hover:text-white transition-colors"
                >
                  Reset checklist
                </button>
              </div>
            </motion.div>
          </div>

          {/* Right Column - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="bg-gradient-to-br from-purple-600/20 via-blue-600/20 to-cyan-600/20 backdrop-blur-xl border border-gray-700 rounded-2xl p-6 sticky top-24">
              {/* Header */}
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-white"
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
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Contact Us
                </h3>
                <p className="text-sm text-gray-400">
                  Get expert guidance for your bot project
                </p>
              </div>

              {/* Success Message */}
              <AnimatePresence>
                {formSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mb-4 p-3 bg-green-500/20 border border-green-500/30 rounded-lg text-center"
                  >
                    <p className="text-sm text-green-400">
                      ✓ Message sent successfully!
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Form */}
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={contactForm.name}
                    onChange={handleContactChange}
                    required
                    className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={contactForm.email}
                    onChange={handleContactChange}
                    required
                    className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    placeholder="john@company.com"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Company
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={contactForm.company}
                    onChange={handleContactChange}
                    className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                    placeholder="Your Company"
                  />
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={contactForm.message}
                    onChange={handleContactChange}
                    required
                    rows="4"
                    className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all resize-none"
                    placeholder="Tell us about your bot project..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all shadow-lg hover:shadow-purple-500/25 flex items-center justify-center gap-2"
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
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                  Send Message
                </motion.button>
              </form>

              {/* Contact Info */}
              <div className="mt-6 pt-4 border-t border-gray-700">
                <div className="flex items-center gap-3 text-sm text-gray-400 mb-2">
                  <svg
                    className="w-4 h-4 text-purple-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <svg
                    className="w-4 h-4 text-blue-400"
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
                  <span>support@botgarage.ai</span>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-4 flex justify-center gap-2">
                <span className="px-2 py-1 bg-gray-700/30 rounded text-xs text-gray-400">
                  24h Response
                </span>
                <span className="px-2 py-1 bg-gray-700/30 rounded text-xs text-gray-400">
                  Free Consultation
                </span>
                <span className="px-2 py-1 bg-gray-700/30 rounded text-xs text-gray-400">
                  Expert Team
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Additional Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 grid sm:grid-cols-3 gap-4"
        >
          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">📚</span>
              <h4 className="text-white font-semibold">Documentation</h4>
            </div>
            <p className="text-xs text-gray-400">
              Access our comprehensive API docs and guides
            </p>
          </div>

          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">🎓</span>
              <h4 className="text-white font-semibold">Tutorials</h4>
            </div>
            <p className="text-xs text-gray-400">
              Step-by-step video tutorials for bot building
            </p>
          </div>

          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">💬</span>
              <h4 className="text-white font-semibold">Community</h4>
            </div>
            <p className="text-xs text-gray-400">
              Join our Discord for peer support and ideas
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResourcesSection;
