import React from "react"
import { motion } from "framer-motion"
import { Button } from "../components/ui/button"
import { ArrowRight, Linkedin, Mail, Phone, MapPin } from "lucide-react"
import BookingCalendar from "@/components/BookingCalendar"

const ContactInfo = ({ icon: Icon, text, link }) => (
  <motion.a
    href={link}
    whileHover={{ scale: 1.05 }}
    className="flex items-center gap-2 text-white hover:text-blue-200"
  >
    <Icon className="w-5 h-5" />
    <span>{text}</span>
  </motion.a>
)

function Contact() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-blue-500 text-white rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
              <div className="space-y-4">
                <ContactInfo 
                  icon={MapPin} 
                  text="9275 Cartersville Road, Columbia, MD, 21046, United States"
                />
                <ContactInfo 
                  icon={Phone} 
                  text="USA: +1 (770) 877-2330"
                  link="tel:+17708772330"
                />
                <ContactInfo 
                  icon={Phone} 
                  text="Pakistan: +923470747761"
                  link="tel:+923470747761"
                />
                <ContactInfo 
                  icon={Mail} 
                  text="kushmir@gmail.com"
                  link="mailto:kushmir@gmail.com"
                />
                <ContactInfo 
                  icon={Mail} 
                  text="Zohaib@omnidigitalapps.com"
                  link="mailto:Zohaib@omnidigitalapps.com"
                />
                <ContactInfo 
                  icon={Linkedin} 
                  text="Follow us on LinkedIn"
                  link="https://www.linkedin.com/company/omni-digital-apps/?viewAsMember=true"
                />
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
              <p className="mb-8">
                Join our growing list of satisfied clients and transform your business with our mobile app solutions.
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
                  variant="outline" 
                  className="group text-blue-600 border-blue-500 hover:bg-blue-100 hover:text-blue-700"
                >
                  Apply to Work With Me!
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.a>
            </div>
          </div>
        </motion.div>

        <div className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="text-3xl font-bold mb-4">Schedule a Meeting</h2>
            <p className="text-lg text-muted-foreground">
              Choose a convenient time for us to discuss your project
            </p>
          </motion.div>
          <BookingCalendar />
        </div>
      </div>
    </section>
  )
}

export default Contact