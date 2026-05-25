import React from "react"
    import { motion } from "framer-motion"
    import { Button } from "@/components/ui/button"
    import { ArrowRight, ExternalLink, Youtube } from "lucide-react"

    const ProjectCard = ({ title, description, image, websiteLink, youtubeLink, category }) => (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col h-full border border-gray-200 hover:shadow-blue-500/30 transition-shadow duration-300"
      >
        <div className="relative w-full h-56 sm:h-64">
          <img
            src={image}
            alt={`${title} logo`}
            className="absolute inset-0 w-full h-full object-contain p-4 sm:p-6 bg-gray-50"
          />
        </div>
        <div className="p-6 sm:p-8 flex flex-col flex-grow">
          {category && (
            <span className="inline-block bg-blue-100 text-blue-700 text-xs font-semibold px-2.5 py-0.5 rounded-full mb-3 self-start">
              {category}
            </span>
          )}
          <h3 className="text-2xl font-bold mb-3 text-gray-800">{title}</h3>
          <p className="text-gray-600 leading-relaxed mb-6 text-sm flex-grow">{description}</p>
          <div className="mt-auto flex flex-wrap gap-3">
            {websiteLink && (
              <a href={websiteLink} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[120px]">
                <Button variant="outline" className="w-full group border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition-colors duration-300">
                  Website
                  <ExternalLink className="ml-2 w-4 h-4 group-hover:text-white transition-colors duration-300" />
                </Button>
              </a>
            )}
            {youtubeLink && (
              <a href={youtubeLink} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[120px]">
                <Button variant="outline" className="w-full group border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-colors duration-300">
                  YouTube
                  <Youtube className="ml-2 w-4 h-4 group-hover:text-white transition-colors duration-300" />
                </Button>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    )

    function Portfolio() {
      const projects = [
        {
          title: "Passport Bros Dating Show",
          category: "Reality Show",
          description: "Discover the Variety and Excitement of Dating Worldwide! The Passport Bros Dating Show is the thrilling precursor to the highly anticipated Passport Bros Reality Series AND your go-to channel for connecting with beautiful women in the Dominican Republic, Colombia, Thailand, Brazil and beyond. Whether you're a Jetsetter dating in person or a regular guy romancing virtually, during our weekly livestreams it goes DOWN! ✈✨ This channel is perfect for Globetrotters, Digital Nomads and anyone else curious about the Passport Bro lifestyle. 🌅 Don't miss the chance to date the most exotic women in the world alongside the Passport Bros! 🌎 🌟 New Videos and Streams every week! Subscribe for your chance to join the community.",
          image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/229a4df535bfe104a72e5ceb2dc4ab9b.png",
          websiteLink: "https://www.passportbrossantodomingo.com/",
          youtubeLink: "https://www.youtube.com/@PassportBrosDatingShow"
        },
        {
          title: "ASMS Medical",
          category: "Medical Tourism & YouTube Channel",
          description: "ASMS is a Plastic Surgery group connecting clients with great services overseas. We lead the way in American Surgery Tourism!",
          image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/fd65904a16bf025a9a1dd41751d9ab1b.jpg",
          websiteLink: "https://www.asmsmedical.org/",
          youtubeLink: "https://www.youtube.com/channel/UCdT5MhuzzWWreRRhKykN8gg"
        },
        {
          title: "Omni Digital Solutions",
          category: "Digital Solutions Provider",
          description: "Omni Digital Solutions is your partner in creating cutting-edge mobile applications and digital experiences that drive growth and engagement. We build platforms like this very website!",
          image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/df852ba7c2448a3f50f6fa90e57cd585.png",
          websiteLink: "https://omnidigitalapps.com/",
          youtubeLink: null
        },
        {
          title: "Econommunity",
          category: "Community & E-commerce Platform",
          description: "Econommunity fosters vibrant online communities centered around shared economic interests and facilitates seamless e-commerce experiences for its members. A groundbreaking platform for growth and connection.",
          image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/1b8a6ed4e4c26db7a4ea4664c383de20.jpg",
          websiteLink: null,
          youtubeLink: null
        },
        {
          title: "Safari Eats Food Delivery",
          category: "Food Delivery App",
          description: "Safari Eats delivers your favorite local and international cuisines right to your doorstep. Experience a world of flavors with fast, reliable, and convenient food delivery services.",
          image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/ef1674eb2126eef4a7518f96e2627a97.jpg",
          websiteLink: null,
          youtubeLink: null
        }
      ]

      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100">
          {/* Hero Section */}
          <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-center max-w-3xl mx-auto"
              >
                <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
                  Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-300 via-teal-300 to-green-300">
                    Showcase
                  </span>
                </h1>
                <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto">
                  Explore our impactful projects and client success stories.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Projects Grid */}
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 xl:gap-12">
                {projects.map((project, index) => (
                  <ProjectCard key={index} {...project} />
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="py-16 md:py-20 bg-gray-50">
            <div className="container mx-auto px-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl p-8 md:p-12 text-center shadow-xl"
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Have a Project in Mind?</h2>
                <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
                  Let's collaborate to transform your innovative ideas into reality.
                </p>
                <motion.a
                  href="https://docs.google.com/forms/d/1JgE_31X6Ies-OtO1uLk8mdU8wzTCXdKPWPirPaolLK8/edit"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(255, 255, 255, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" className="bg-white text-blue-600 font-semibold hover:bg-blue-100 transition-colors duration-300 py-3 px-8 rounded-lg shadow-md hover:shadow-lg group">
                    Start Your Project
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </motion.a>
              </motion.div>
            </div>
          </section>
        </div>
      )
    }

    export default Portfolio