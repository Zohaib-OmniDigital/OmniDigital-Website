import React from "react"
    import { motion } from "framer-motion"
    import { Button } from "@/components/ui/button"
    import { ArrowRight, ExternalLink, Youtube } from "lucide-react"
    import { Link } from "react-router-dom"

    const ProjectCardPreview = ({ title, description, image, websiteLink, youtubeLink, category }) => (
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="bg-white rounded-xl shadow-lg overflow-hidden flex flex-col h-full border border-gray-200 hover:shadow-blue-500/20 transition-shadow duration-300"
      >
        <div className="relative w-full h-48 sm:h-56">
          <img
            src={image}
            alt={`${title} preview`}
            className="absolute inset-0 w-full h-full object-contain p-4 bg-gray-50"
          />
        </div>
        <div className="p-6 flex flex-col flex-grow">
          {category && (
            <span className="inline-block bg-indigo-100 text-indigo-700 text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2 self-start">
              {category}
            </span>
          )}
          <h3 className="text-xl font-bold mb-2 text-gray-800">{title}</h3>
          <p className="text-gray-600 leading-relaxed text-sm mb-4 line-clamp-3 flex-grow">{description}</p>
          <div className="mt-auto flex flex-wrap gap-2">
            {websiteLink && (
              <a href={websiteLink} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[100px]">
                <Button variant="outline" size="sm" className="w-full group border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white transition-colors duration-300">
                  Website
                  <ExternalLink className="ml-1.5 w-3.5 h-3.5 group-hover:text-white transition-colors" />
                </Button>
              </a>
            )}
            {youtubeLink && (
              <a href={youtubeLink} target="_blank" rel="noopener noreferrer" className="flex-1 min-w-[100px]">
                <Button variant="outline" size="sm" className="w-full group border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-colors duration-300">
                  YouTube
                  <Youtube className="ml-1.5 w-3.5 h-3.5 group-hover:text-white transition-colors" />
                </Button>
              </a>
            )}
          </div>
        </div>
      </motion.div>
    )

    const HomePortfolioPreview = () => {
      const previewProjects = [
        {
          title: "Passport Bros Dating Show",
          category: "Reality Show",
          description: "Connecting beautiful women worldwide. Features live streams and global dating insights.",
          image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/229a4df535bfe104a72e5ceb2dc4ab9b.png",
          websiteLink: "https://www.passportbrossantodomingo.com/",
          youtubeLink: "https://www.youtube.com/@PassportBrosDatingShow"
        },
        {
          title: "ASMS Medical",
          category: "Medical Tourism",
          description: "Leading American Surgery Tourism, connecting clients with top-tier medical services overseas.",
          image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/fd65904a16bf025a9a1dd41751d9ab1b.jpg",
          websiteLink: "https://www.asmsmedical.org/",
          youtubeLink: "https://www.youtube.com/channel/UCdT5MhuzzWWreRRhKykN8gg"
        },
        {
          title: "Safari Eats Food Delivery",
          category: "Food Delivery App",
          description: "Delivering a world of flavors to your doorstep. Fast, reliable, and convenient food delivery.",
          image: "https://storage.googleapis.com/hostinger-horizons-assets-prod/80d464b6-58fa-4e4a-b574-1786952e3615/ef1674eb2126eef4a7518f96e2627a97.jpg",
          websiteLink: null, 
          youtubeLink: null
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
                Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-indigo-600">Showcase</span>
              </h2>
              <p className="text-lg md:text-xl text-gray-600">
                Explore our impactful projects and client success stories.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10 mb-12 md:mb-16">
              {previewProjects.map((project, index) => (
                <ProjectCardPreview key={index} {...project} />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <Link to="/portfolio">
                <Button size="lg" className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 group">
                  View All Projects
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      )
    }

    export default HomePortfolioPreview