import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Lightbulb, Zap, BarChart3, MessageSquare, Search, Award, Briefcase, CheckCircle } from "lucide-react";
import BookingCalendar from "@/components/BookingCalendar";
import BrandSlider from "@/components/BrandSlider";
import HomePortfolioPreview from "@/components/HomePortfolioPreview";
import HomeTeamPreview from "@/components/HomeTeamPreview";
import { Link } from "react-router-dom";
const FeatureCard = ({
  icon: Icon,
  title,
  description,
  delay
}) => <motion.div initial={{
  opacity: 0,
  y: 20
}} whileInView={{
  opacity: 1,
  y: 0
}} viewport={{
  once: true,
  amount: 0.3
}} transition={{
  duration: 0.5,
  delay
}} className="p-6 md:p-8 rounded-xl border bg-white shadow-lg hover:shadow-blue-500/20 transition-all duration-300 flex flex-col items-center text-center h-full">
    <div className="p-4 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full mb-6 inline-block">
      <Icon className="w-8 h-8 text-white" />
    </div>
    <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-3">{title}</h3>
    <p className="text-gray-600 leading-relaxed text-sm flex-grow">{description}</p>
  </motion.div>;
const ProcessStep = ({
  icon: Icon,
  title,
  description,
  delay
}) => <motion.div initial={{
  opacity: 0,
  x: -20
}} whileInView={{
  opacity: 1,
  x: 0
}} viewport={{
  once: true,
  amount: 0.3
}} transition={{
  duration: 0.5,
  delay
}} className="flex items-start space-x-4 p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
    <div className="flex-shrink-0 p-3 bg-blue-100 text-blue-600 rounded-full">
      <Icon className="w-6 h-6" />
    </div>
    <div>
      <h4 className="text-lg font-semibold text-gray-800 mb-1">{title}</h4>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  </motion.div>;
function Home() {
  return <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="container mx-auto px-4 z-10 relative">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6,
          ease: "easeOut"
        }} className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-8 text-gray-900 leading-tight">
              Launch Your Vision with
              <span className="block mt-2 sm:mt-3 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600">
                Expert App Development
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto">We craft stunning, high-performance mobile applications that captivate users, drive engagement, and accelerate your business growth.</p>
            <motion.div initial={{
            opacity: 0,
            scale: 0.8
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: 0.5,
            delay: 0.3,
            type: "spring",
            stiffness: 150
          }} className="flex flex-col sm:flex-row justify-center items-center gap-4">
              <Link to="/contact">
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group">
                  Get a Free Quote
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/portfolio">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-blue-600 border-blue-500 hover:bg-blue-50 hover:text-blue-700 font-semibold py-3 px-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 group">
                  View Our Work
                  <Briefcase className="ml-2 w-5 h-5 group-hover:rotate-[10deg] transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent z-0"></div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true,
          amount: 0.2
        }} transition={{
          duration: 0.5
        }} className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Why <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-600">Partner With Us</span>?
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              We're not just developers; we're innovators dedicated to your success. Experience the difference with our client-centric approach and cutting-edge solutions.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
            <FeatureCard icon={Lightbulb} title="Innovative Solutions" description="We leverage the latest technologies to build future-proof applications that set you apart." delay={0.1} />
            <FeatureCard icon={Zap} title="Rapid Development" description="Our agile methodology ensures timely delivery without compromising on quality or performance." delay={0.2} />
            <FeatureCard icon={Users} title="User-Centric Design" description="Intuitive and engaging user experiences are at the heart of every app we create." delay={0.3} />
            <FeatureCard icon={BarChart3} title="Scalable Architecture" description="We build apps designed to grow with your business, handling increasing loads seamlessly." delay={0.4} />
            <FeatureCard icon={MessageSquare} title="Transparent Communication" description="Stay informed with regular updates and clear communication throughout the project lifecycle." delay={0.5} />
            <FeatureCard icon={Award} title="Proven Track Record" description="Our portfolio showcases successful projects across various industries, delivering tangible results." delay={0.6} />
          </div>
        </div>
      </section>

      <HomePortfolioPreview />
      
      {/* Our Process Section */}
      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true,
          amount: 0.2
        }} transition={{
          duration: 0.5
        }} className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-600">Streamlined Process</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              From initial concept to final launch and beyond, we follow a structured approach to ensure project success and client satisfaction.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProcessStep icon={Search} title="Discovery & Planning" description="Understanding your goals, target audience, and project requirements to create a solid foundation." delay={0.1} />
            <ProcessStep icon={Lightbulb} title="Design & Prototyping" description="Crafting intuitive UI/UX designs and interactive prototypes for user validation." delay={0.2} />
            <ProcessStep icon={Zap} title="Development & Testing" description="Building robust applications with clean code and rigorous testing for optimal performance." delay={0.3} />
            <ProcessStep icon={CheckCircle} title="Deployment & Support" description="Seamless app store submission and ongoing support to ensure long-term success." delay={0.4} />
          </div>
        </div>
      </section>

      <HomeTeamPreview />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true,
          amount: 0.3
        }} transition={{
          duration: 0.5
        }} className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Trusted By <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-600">Industry Leaders</span>
            </h2>
            <p className="text-lg md:text-xl text-gray-600">
              Partnering with innovative companies worldwide to deliver exceptional digital products.
            </p>
          </motion.div>
          <BrandSlider className="max-w-6xl mx-auto" />
        </div>
      </section>

      <section className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true,
          amount: 0.3
        }} transition={{
          duration: 0.5
        }} className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Schedule a Free Consultation</h2>
            <p className="text-lg text-gray-600">
              Ready to discuss your project? Book a free consultation with our experts to explore how we can bring your app idea to life.
            </p>
          </motion.div>
          <BookingCalendar className="mb-16 md:mb-20" />
        </div>
      </section>

      <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="container mx-auto px-4">
          <motion.div initial={{
          opacity: 0,
          scale: 0.95
        }} whileInView={{
          opacity: 1,
          scale: 1
        }} viewport={{
          once: true,
          amount: 0.5
        }} transition={{
          duration: 0.5
        }} className="text-white rounded-2xl p-8 md:p-16 text-center">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Elevate Your Business?</h2>
            <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto text-blue-100">
              Let's collaborate to build a powerful mobile application that stands out in the market and drives significant results.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-white text-blue-600 font-semibold hover:bg-blue-100 transition-colors duration-300 py-4 px-10 rounded-lg shadow-md hover:shadow-xl group text-lg">
                Start Your Project Today
                <ArrowRight className="ml-2.5 w-6 h-6 group-hover:translate-x-1.5 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>;
}
export default Home;