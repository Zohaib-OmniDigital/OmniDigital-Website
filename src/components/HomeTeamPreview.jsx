import React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Linkedin } from "lucide-react"
import { Link } from "react-router-dom"

const TeamMemberCardPreview = ({ name, role, image, social, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.5, delay }}
    className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full border border-gray-200 hover:shadow-blue-500/20 transition-shadow duration-300"
  >
    <div className="relative w-full pt-[100%]"> {/* Aspect ratio 1:1 for image container */}
      <img
        src={image}
        alt={name}
        className="absolute inset-0 w-full h-full object-cover"
      />
    </div>
    <div className="p-6 flex flex-col flex-grow text-center">
      <h3 className="text-xl font-bold mb-1 text-gray-800">{name}</h3>
      <p className="text-blue-600 text-sm mb-4 font-medium">{role}</p>
      {social.linkedin && (
        <a
          href={social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-blue-500 transition-colors mx-auto"
          aria-label={`${name}'s LinkedIn Profile`}
        >
          <Linkedin className="w-6 h-6" />
        </a>
      )}
    </div>
  </motion.div>
)

const HomeTeamPreview = () => {
  const previewTeamMembers = [
    {
      name: "Kushmir Powers",
      role: "Software Engineer",
      image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/18e9be21fd323274c9255fd974c2769e.jpg",
      social: { linkedin: "https://www.linkedin.com/in/kushmir-powers-54100514/" }
    },
    {
      name: "Zohaib Tahir",
      role: "Full Stack App Developer",
      image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/da7a7dd3a404209d101b8d711ce76456.jpg",
      social: { linkedin: "https://www.linkedin.com/in/infozohaibtahir/" }
    },
    {
      name: "Saad Mehmood",
      role: "AI Engineer",
      image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/590466ef8879ce894f7b085f547ff2ab.jpg",
      social: { linkedin: "https://www.linkedin.com/in/msaadmehmood/" }
    }
  ]

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Meet Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-600">Core Experts</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-600">
            The passionate minds driving innovation and delivering excellence in every project.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10 mb-12 md:mb-16">
          {previewTeamMembers.map((member, index) => (
            <TeamMemberCardPreview key={index} {...member} delay={index * 0.1} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <Link to="/team">
            <Button size="lg" className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group">
              Meet The Full Team
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default HomeTeamPreview