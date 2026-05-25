import React from "react"
import { motion } from "framer-motion"
import { Button } from "../components/ui/button"
import { ArrowRight, Award, Users, Clock } from "lucide-react"

const StatCard = ({ icon: Icon, number, text }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.05 }}
    transition={{ duration: 0.5 }}
    className="p-6 rounded-xl border bg-white shadow-lg text-center"
  >
    <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4 mx-auto">
      <Icon className="w-6 h-6 text-blue-500" />
    </div>
    <h3 className="text-3xl font-bold mb-2">{number}</h3>
    <p className="text-muted-foreground">{text}</p>
  </motion.div>
)

function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About <span className="gradient-text">Omni Digital</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              We are a team of passionate developers dedicated to creating exceptional mobile applications that transform businesses.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <StatCard
              icon={Award}
              number="100+"
              text="Projects Completed"
            />
            <StatCard
              icon={Users}
              number="50+"
              text="Happy Clients"
            />
            <StatCard
              icon={Clock}
              number="5+"
              text="Years Experience"
            />
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-blue-500 text-white rounded-2xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              To deliver innovative mobile solutions that empower businesses to thrive in the digital age.
            </p>
            <motion.a
              href="https://docs.google.com/forms/d/1JgE_31X6Ies-OtO1uLk8mdU8wzTCXdKPWPirPaolLK8/edit"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" variant="secondary" className="group mouse-cursor-gradient-tracking">
                Work With Us
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default About