import React from "react"
import { motion } from "framer-motion"
import { Button } from "../components/ui/button"
import { ArrowRight, Check, X } from "lucide-react"

const PriceCard = ({ title, priceRange, features, isPopular, description, discount }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.02 }}
    transition={{ duration: 0.5 }}
    className={`p-6 rounded-xl border bg-white shadow-lg relative flex flex-col h-full ${
      isPopular ? "border-blue-500 shadow-blue-100" : "border-gray-200"
    }`}
  >
    {isPopular && (
      <div className="absolute -top-4 left-1/2 -translate-x-1/2">
        <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium shadow-md">
          Most Popular
        </span>
      </div>
    )}
    <div className="text-center mb-6 pt-4">
      <h3 className="text-xl font-semibold mb-1 text-gray-800">{title}</h3>
      <div className="flex items-baseline justify-center gap-1">
        {discount && priceRange.originalMin && (
           <span className="text-lg text-red-500 font-medium line-through mr-2">${priceRange.originalMin} - ${priceRange.originalMax}</span>
        )}
        <span className="text-3xl md:text-4xl font-bold text-gray-900">${priceRange.min} - ${priceRange.max}</span>
      </div>
       {discount && (
        <p className="text-sm text-green-600 font-semibold mt-1">{discount}% OFF Limited Time!</p>
      )}
      {description && <p className="text-sm text-gray-500 mt-2">{description}</p>}
    </div>
    <ul className="space-y-3 mb-6 flex-grow">
      {features.map((feature, index) => (
        <li key={index} className="flex items-start gap-2">
          {feature.included ? (
            <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
          ) : (
            <X className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
          )}
          <span className={`text-sm ${feature.included ? "text-gray-700" : "text-gray-400"}`}>
            {feature.text}
          </span>
        </li>
      ))}
    </ul>
    <motion.a
      href="https://docs.google.com/forms/d/1JgE_31X6Ies-OtO1uLk8mdU8wzTCXdKPWPirPaolLK8/edit"
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="mt-auto"
    >
      <Button 
        className={`w-full group ${
          isPopular ? "glow-button" : "bg-gray-100 hover:bg-gray-200 text-gray-700"
        }`}
      >
        Get Started
        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </Button>
    </motion.a>
  </motion.div>
)

function Pricing() {
  const pricingPlans = [
    {
      title: "Basic Mobile App",
      priceRange: { min: "1,450", max: "2,500" },
      isPopular: false,
      description: "Ideal for startups and simple app concepts.",
      features: [
        { text: "Core Functionality", included: true },
        { text: "Standard UI/UX Design", included: true },
        { text: "iOS & Android (Native Basic)", included: true },
        { text: "Basic Backend", included: true },
        { text: "App Store Submission", included: true },
        { text: "Limited Revisions", included: true },
        { text: "Basic QA Testing", included: true },
        { text: "Advanced Features", included: false },
        { text: "Ongoing Support (add-on)", included: false },
      ],
    },
    {
      title: "Premium Mobile App",
      priceRange: { min: "2,500", max: "5,000" },
      isPopular: true,
      description: "Perfect for growing businesses needing more features.",
      features: [
        { text: "Expanded Functionality", included: true },
        { text: "Custom UI/UX Design", included: true },
        { text: "iOS & Android (Native Advanced)", included: true },
        { text: "Scalable Backend", included: true },
        { text: "API Integrations (Basic)", included: true },
        { text: "Multiple Revisions", included: true },
        { text: "Comprehensive QA Testing", included: true },
        { text: "Push Notifications", included: true },
        { text: "Analytics Integration", included: true },
        { text: "Post-launch Support (Basic)", included: false },
      ],
    },
    {
      title: "Advance Mobile App",
      priceRange: { min: "5,000", max: "10,000" },
      isPopular: false,
      description: "For complex apps requiring advanced integrations.",
      features: [
        { text: "Complex Feature Set", included: true },
        { text: "High-Fidelity UI/UX Design", included: true },
        { text: "Robust iOS & Android (Native Pro)", included: true },
        { text: "Advanced Backend & Microservices", included: true },
        { text: "Complex API Integrations", included: true },
        { text: "User Authentication & Security", included: true },
        { text: "Detailed Analytics & Reporting", included: true },
        { text: "Performance Optimization", included: true },
        { text: "Priority Support", included: true },
        { text: "Source Code Ownership", included: true },
      ],
    },
    {
      title: "Full High-Level App",
      priceRange: { min: "10,000", max: "50,000+" },
      isPopular: false,
      description: "Top-tier, enterprise-grade, high-quality custom app.",
      features: [
        { text: "Enterprise-Grade Architecture", included: true },
        { text: "Cutting-Edge UI/UX & Animations", included: true },
        { text: "All Platforms (Native & Cross-Platform options)", included: true },
        { text: "AI/ML Integration Capabilities", included: true },
        { text: "Full Suite of API Integrations", included: true },
        { text: "Advanced Security & Compliance", included: true },
        { text: "Dedicated Project Management", included: true },
        { text: "Continuous Integration/Deployment (CI/CD)", included: true },
        { text: "Extensive Post-launch Support & Maintenance", included: true },
        { text: "Scalability & Future-Proofing", included: true },
      ],
    },
  ]

  return (
    <>
      <style jsx global>{`
        .glow-button {
          background: linear-gradient(to right, #3b82f6, #6366f1);
          color: white;
          box-shadow: 0 4px 15px 0 rgba(59, 130, 246, 0.75);
        }
        .glow-button:hover {
          box-shadow: 0 6px 20px 0 rgba(59, 130, 246, 0.95);
          background: linear-gradient(to right, #2563eb, #4f46e5);
        }
        .gradient-text {
          background: linear-gradient(to right, #3b82f6, #6366f1);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-fill-color: transparent;
        }
      `}</style>
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-br from-slate-50 to-blue-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 text-gray-900">
              Our App Development <span className="gradient-text">Packages</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-10">
              Find the perfect plan to bring your mobile app vision to life, from simple concepts to enterprise-grade solutions.
            </p>
          </motion.div>
        </div>
      </section>
      
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
           <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Standard <span className="gradient-text">Pricing</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              Explore our full range of development packages.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8 xl:gap-12">
            {pricingPlans.map((plan, index) => (
              <PriceCard key={index} {...plan} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl p-8 md:p-12 text-center shadow-xl"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Discuss Your Project?</h2>
            <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
              Each project is unique. Contact us for a personalized quote and consultation.
            </p>
            <motion.a
              href="https://docs.google.com/forms/d/1JgE_31X6Ies-OtO1uLk8mdU8wzTCXdKPWPirPaolLK8/edit"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(255, 255, 255, 0.3)" }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" className="bg-white text-blue-600 font-semibold hover:bg-blue-100 transition-colors duration-300 py-3 px-8 rounded-lg shadow-md hover:shadow-lg group">
                Get a Custom Quote
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.a>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12 md:mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </motion.div>
          <div className="space-y-6">
            {[
              {
                q: "What determines the final price within a range?",
                a: "The final price depends on the complexity of features, design intricacy, number of screens, third-party integrations, and specific technological requirements."
              },
              {
                q: "Are these prices fixed or estimates?",
                a: "These are estimated ranges. We provide a detailed, fixed quote after understanding your specific project requirements through a consultation."
              },
              {
                q: "What if my project doesn't fit these packages?",
                a: "No problem! We specialize in custom solutions. Contact us, and we'll tailor a plan specifically for your unique app idea and budget."
              },
              {
                q: "Is post-launch support included?",
                a: "Basic post-launch support varies by package. Comprehensive maintenance and support plans are available as add-ons or included in higher-tier packages."
              },
              {
                q: "How long does the special offer last?",
                a: "The special discount offer is for a limited time only. Please check the promotional banners or contact us for exact end dates."
              }
            ].map((faq, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{faq.q}</h3>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Pricing
export { PriceCard }