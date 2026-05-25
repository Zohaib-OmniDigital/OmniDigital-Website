import React from "react"
import { motion } from "framer-motion"
import { Button } from "../components/ui/button"
import { 
  ArrowRight, Shield, Cloud, Users, Zap, Settings, LineChart,
  Database, Lock, Server, Globe, Cpu, BarChart, Network, Check
} from "lucide-react"

const FeatureCard = ({ icon: Icon, title, description }) => (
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
    <p className="text-muted-foreground">{description}</p>
  </motion.div>
)

function EnterpriseSolutions() {
  const features = [
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Bank-grade security measures with end-to-end encryption and compliance with industry standards."
    },
    {
      icon: Cloud,
      title: "Scalable Infrastructure",
      description: "Cloud-native architecture that grows with your business needs and handles millions of users."
    },
    {
      icon: Database,
      title: "Data Management",
      description: "Advanced data handling with real-time synchronization and automated backups."
    },
    {
      icon: Lock,
      title: "Compliance & Security",
      description: "GDPR, HIPAA, and industry-specific compliance with regular security audits."
    },
    {
      icon: Server,
      title: "High Availability",
      description: "99.99% uptime guarantee with load balancing and failover protection."
    },
    {
      icon: Globe,
      title: "Global Deployment",
      description: "Multi-region deployment with CDN integration for optimal performance worldwide."
    },
    {
      icon: Cpu,
      title: "AI Integration",
      description: "Advanced AI/ML capabilities for intelligent feature implementation."
    },
    {
      icon: Network,
      title: "API Integration",
      description: "Seamless integration with existing enterprise systems and third-party services."
    }
  ]

  const benefits = [
    {
      icon: Zap,
      title: "Performance at Scale",
      description: "Handle millions of users with consistent high performance."
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "Military-grade security protocols and compliance measures."
    },
    {
      icon: LineChart,
      title: "Advanced Analytics",
      description: "Real-time insights and predictive analytics capabilities."
    },
    {
      icon: Users,
      title: "Dedicated Support",
      description: "24/7 priority support with dedicated account management."
    }
  ]

  return (
    <>
      <section className="pt-32 pb-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Enterprise <span className="gradient-text">Solutions</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Scalable, secure, and customized mobile solutions for large organizations
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-blue-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Enterprise-Grade Solutions</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Military-Grade Security</h3>
                    <p className="text-muted-foreground">
                      End-to-end encryption, secure data handling, and regular security audits.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Cloud className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Cloud Infrastructure</h3>
                    <p className="text-muted-foreground">
                      Scalable cloud architecture with global deployment capabilities.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Database className="w-6 h-6 text-blue-500 shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Advanced Data Management</h3>
                    <p className="text-muted-foreground">
                      Real-time synchronization with automated backup systems.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
            <div className="bg-blue-500 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Enterprise Package Includes:</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  <span>Custom Development Solutions</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  <span>Dedicated Project Team</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  <span>24/7 Priority Support</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  <span>Custom Integration Services</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  <span>Advanced Security Features</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  <span>Scalable Infrastructure</span>
                </li>
              </ul>
              <motion.a
                href="https://docs.google.com/forms/d/1JgE_31X6Ies-OtO1uLk8mdU8wzTCXdKPWPirPaolLK8/edit"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button size="lg" variant="secondary" className="w-full group text-white bg-transparent border-white hover:bg-white hover:text-blue-500">
                  Schedule a Consultation
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-400 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Enterprise Solutions?</h2>
            <p className="text-xl max-w-2xl mx-auto">
              Get unmatched scalability, security, and support for your enterprise applications
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-6 bg-white/10 rounded-xl backdrop-blur-sm"
              >
                <benefit.icon className="w-10 h-10 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-white/90">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-2xl p-8 md:p-12 text-center"
          >
            <h2 className="text-3xl font-bold mb-6">Ready to Scale Your Business?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Let's discuss how our enterprise solutions can help your organization grow
            </p>
            <motion.a
              href="https://docs.google.com/forms/d/1JgE_31X6Ies-OtO1uLk8mdU8wzTCXdKPWPirPaolLK8/edit"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" variant="secondary" className="group text-white bg-transparent border-white hover:bg-white hover:text-blue-500">
                Get Started Now
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.a>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default EnterpriseSolutions