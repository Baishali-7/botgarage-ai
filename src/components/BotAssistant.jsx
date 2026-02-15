import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Mock data - replace with your actual data
const assistantResponses = {
  architecture:
    "**Bot Architecture Layers:**\n\n• **Frontend Layer**: React/Vue chat interface, mobile SDKs, web widgets\n• **NLP Layer**: Intent classification, entity extraction, context management\n• **Business Logic**: Workflow engine, rule processing, state management\n• **Integration Layer**: APIs, databases, CRM connectors\n• **Data Layer**: Conversation storage, analytics, training data",

  checklist:
    "**Deployment Checklist:**\n\n✅ Define success metrics (CSAT, resolution rate)\n✅ Set up monitoring (logging, error tracking)\n✅ Configure fallback responses\n✅ Test edge cases (typos, slang, off-topic)\n✅ Plan human handoff strategy\n✅ Privacy compliance (GDPR, CCPA)\n✅ Load testing (concurrent users)\n✅ CI/CD pipeline setup",

  difference:
    "**Bot Type Comparison:**\n\n**Rule-Based**\n• Follows strict if/then logic\n• Predictable but rigid\n• Best for FAQs\n\n**AI/LLM**\n• Understands context\n• Handles variations\n• Requires training\n\n**Hybrid**\n• Rules for simple cases\n• AI for complex ones\n• Most balanced\n\n**Agent**\n• Autonomous decisions\n• Multi-step tasks\n• Learns from feedback",

  cost: "**Cost Breakdown:**\n\n**Development:** $15k-50k\n• Design: $3k-8k\n• Development: $10k-30k\n• Testing: $2k-12k\n\n**Monthly Operations:** $500-5k\n• Hosting: $100-1k\n• API calls: $200-2k\n• Maintenance: $200-2k\n\n**Training Data:** $2k-10k one-time",

  workflow:
    "**Sample Customer Support Workflow:**\n\n1️⃣ **User Message**\n   → Intent: Password reset\n   → Sentiment: Frustrated\n\n2️⃣ **Bot Logic**\n   → Verify user identity\n   → Check permissions\n   → Generate reset link\n\n3️⃣ **Response**\n   → Send reset instructions\n   → Offer live chat option\n   → Log resolution\n\n4️⃣ **Follow-up**\n   → Satisfaction survey\n   → Update training data\n   → Analytics tracking",
};

const assistantSuggestions = [
  { key: "arch", label: "🏗️ Show me bot architecture" },
  { key: "check", label: "✅ Deployment checklist" },
  { key: "compare", label: "🔄 Compare bot types" },
  { key: "cost", label: "💰 Estimate costs" },
  { key: "workflow", label: "📋 Sample workflow" },
];

const BotAssistant = () => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "👋 Welcome to **BOTGARAGE Assistant**! I'm your bot planning co-pilot. I can help you with:\n\n• **Architecture design**\n• **Deployment checklists**\n• **Bot type comparisons**\n• **Cost estimates**\n• **Sample workflows**\n\nWhat would you like to explore today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Define refs
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const findResponse = (text) => {
    const lower = text.toLowerCase();
    if (
      lower.includes("architect") ||
      lower.includes("structure") ||
      lower.includes("layers")
    )
      return assistantResponses.architecture;
    if (
      lower.includes("checklist") ||
      lower.includes("deploy") ||
      lower.includes("launch")
    )
      return assistantResponses.checklist;
    if (
      lower.includes("differ") ||
      lower.includes("compare") ||
      lower.includes("type") ||
      lower.includes("vs")
    )
      return assistantResponses.difference;
    if (
      lower.includes("cost") ||
      lower.includes("price") ||
      lower.includes("budget")
    )
      return assistantResponses.cost;
    if (
      lower.includes("workflow") ||
      lower.includes("flow") ||
      lower.includes("sample") ||
      lower.includes("example")
    )
      return assistantResponses.workflow;

    return "I can help with **architecture**, **deployment checklists**, **bot type differences**, **cost breakdowns**, and **sample workflows**. Try asking about one of these topics! 📚";
  };

  const handleSend = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;

    // Add user message
    const userMsg = { role: "user", content: msg };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate typing delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Add assistant response
    const assistantMsg = { role: "assistant", content: findResponse(msg) };
    setMessages((prev) => [...prev, assistantMsg]);
    setIsTyping(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content:
          "👋 Welcome back! How can I help you with your bot planning today?",
      },
    ]);
  };

  return (
    <section
      id="assistant"
      className="py-24 px-4 sm:px-6 bg-gradient-to-b from-gray-900 to-gray-800 min-h-screen relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-800/50 border border-gray-700 text-xs font-mono text-gray-400 mb-4 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            AI ASSISTANT • 24/7 AVAILABLE
          </div>

          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-3">
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              BOTGARAGE
            </span>
            <br />
            <span className="text-white">Assistant</span>
          </h2>

          <p className="text-gray-400 text-base max-w-2xl mx-auto">
            Your AI-powered bot planning co-pilot. Ask anything about
            architecture, deployment, costs, and best practices.
          </p>
        </motion.div>

        {/* Chat Container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-600/20 rounded-2xl blur-2xl" />

          <div className="relative bg-gray-800/40 backdrop-blur-xl border border-gray-700 rounded-2xl overflow-hidden">
            {/* Chat Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-700 bg-gray-900/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-blue-600 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-semibold">
                    Bot Planning Assistant
                  </h3>
                  <p className="text-xs text-gray-400">
                    Online • Ready to help
                  </p>
                </div>
              </div>
              <button
                onClick={clearChat}
                className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-1"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                New Chat
              </button>
            </div>

            {/* Messages Area */}
            <div className="h-[400px] overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm whitespace-pre-wrap ${
                        msg.role === "user"
                          ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-br-none"
                          : "bg-gray-700/50 border border-gray-600 text-gray-200 rounded-bl-none"
                      }`}
                    >
                      {msg.role === "assistant" && (
                        <div className="flex items-center gap-2 mb-1 text-xs text-gray-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                          Assistant
                        </div>
                      )}
                      <div className="prose prose-invert max-w-none">
                        {msg.content.split(/(\*\*.*?\*\*)/g).map((part, j) =>
                          part.startsWith("**") && part.endsWith("**") ? (
                            <strong
                              key={j}
                              className="text-purple-300 font-bold"
                            >
                              {part.slice(2, -2)}
                            </strong>
                          ) : (
                            <span
                              key={j}
                              className={
                                msg.role === "user"
                                  ? "text-white"
                                  : "text-gray-300"
                              }
                            >
                              {part}
                            </span>
                          )
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Typing indicator */}
                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="bg-gray-700/50 border border-gray-600 rounded-2xl rounded-bl-none px-4 py-3">
                      <div className="flex gap-1">
                        <span
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        />
                        <span
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        />
                        <span
                          className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
              {/* Scroll anchor */}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggestions */}
            <div className="px-6 py-3 border-t border-gray-700 bg-gray-900/30">
              <p className="text-xs text-gray-500 mb-2">Suggested topics:</p>
              <div className="flex flex-wrap gap-2">
                {assistantSuggestions.map((s) => (
                  <motion.button
                    key={s.key}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleSend(s.label)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-700/50 border border-gray-600 text-gray-300 hover:text-white hover:border-purple-500/50 hover:bg-gray-700 transition-all"
                  >
                    {s.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-gray-700 bg-gray-900/30">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about bot architecture, costs, workflows..."
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                    {input.length}/500
                  </div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleSend()}
                  disabled={!input.trim()}
                  className={`px-4 py-3 rounded-xl font-medium transition-all flex items-center gap-2 ${
                    input.trim()
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-lg shadow-blue-500/25"
                      : "bg-gray-700 text-gray-500 cursor-not-allowed"
                  }`}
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
                  <span className="hidden sm:inline">Send</span>
                </motion.button>
              </div>
              <p className="text-xs text-gray-500 mt-2 text-center">
                Ask me anything about bot planning • Responses are AI-generated
              </p>
            </div>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6"
        >
          {[
            { icon: "🏗️", label: "Architecture" },
            { icon: "✅", label: "Checklists" },
            { icon: "🔄", label: "Comparison" },
            { icon: "💰", label: "Costs" },
            { icon: "📋", label: "Workflows" },
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -2 }}
              className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-lg p-2 text-center cursor-pointer hover:border-purple-500/50 transition-all"
              onClick={() =>
                handleSend(`Tell me about ${item.label.toLowerCase()}`)
              }
            >
              <span className="text-xl mb-1 block">{item.icon}</span>
              <span className="text-xs text-gray-400">{item.label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center gap-6 mt-8 text-xs text-gray-500"
        >
          <span>⚡ 24/7 Availability</span>
          <span>🎯 95% Satisfaction</span>
          <span>📚 100+ Topics</span>
        </motion.div>
      </div>
    </section>
  );
};

export default BotAssistant;
