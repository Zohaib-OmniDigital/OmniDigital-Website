import React from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Smartphone, Code, Palette, Cloud, Shield, Sparkles } from "lucide-react"

const ServiceCard = ({ icon: Icon, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.05 }}
    transition={{ duration: 0.5 }}
    className="p-6 rounded-xl border bg-white shadow-lg"
  >
    <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-4">
      <Icon className="w-6 h-6 text-blue-500" />
    </div>
    <h3 className="text-xl font-semibold mb-2">{title}</h3>
    <p className="text-muted-foreground mb-4">{description}</p>
    <Button 
      variant="outline" 
      className="w-full"
      onClick={() => {
        const { toast } = React.lazy(() => import('@/components/ui/use-toast'));
        toast({
          title: "Feature Not Implemented",
          description: "🚧 This feature isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀",
          variant: "destructive",
        });
      }}
    >
      Learn More
      <ArrowRight className="ml-2 w-4 h-4" />
    </Button>
  </motion.div>
)

function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Our <span className="gradient-text">Services</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Comprehensive mobile app development solutions tailored to your business needs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ServiceCard
              icon={Smartphone}
              title="Mobile Development"
              description="Native and cross-platform mobile app development for iOS and Android platforms."
            />
            <ServiceCard
              icon={Code}
              title="Custom Development"
              description="Tailored solutions built with the latest technologies and best practices."
            />
            <ServiceCard
              icon={Palette}
              title="UI/UX Design"
              description="Beautiful, intuitive interfaces that provide exceptional user experiences."
            />
            <ServiceCard
              icon={Cloud}
              title="Cloud Solutions"
              description="Scalable cloud infrastructure for your mobile applications."
            />
            <ServiceCard
              icon={Shield}
              title="Security"
              description="Enterprise-grade security measures to protect your data."
            />
            <ServiceCard
              icon={Sparkles}
              title="App Optimization"
              description="Performance optimization and maintenance services."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-blue-500 text-white rounded-2xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Let's transform your idea into a powerful mobile application
            </p>
            <motion.a
              href="https://docs.google.com/forms/d/1JgE_31X6Ies-OtO1uLk8mdU8wzTCXdKPWPirPaolLK8/edit"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                className="group bg-white text-blue-600 hover:bg-blue-100 font-semibold py-3 px-8 rounded-lg shadow-md hover:shadow-lg"
              >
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

export default Services