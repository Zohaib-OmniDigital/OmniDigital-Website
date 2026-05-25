import React, { useState } from "react"
import { motion } from "framer-motion"
import { format, addDays, startOfWeek } from "date-fns"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { CalendarPlus as CalendarIcon, Clock, ArrowRight } from 'lucide-react'
import { useToast } from "@/components/ui/use-toast"

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00"
]

const daysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

function BookingCalendar({ className = "" }) {
  const [date, setDate] = useState()
  const [time, setTime] = useState("")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const { toast } = useToast()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!date || !time || !name || !email) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive"
      })
      return
    }

    try {
      const selectedDay = daysOfWeek[date.getDay()]
      const emailBody = `
        New Meeting Request:
        
        Client Details:
        --------------
        Name: ${name}
        Email: ${email}
        
        Meeting Details:
        --------------
        Day: ${selectedDay}
        Date: ${format(date, "PPPP")}
        Time: ${time}
        
        Additional Information:
        -------------------
        ${message || "No additional message provided"}
        
        Booking made on: ${format(new Date(), "PPPP")}
      `

      const emailData = {
        to: "zr85790@gmail.com",
        subject: `New Meeting Request from ${name}`,
        text: emailBody
      }

      console.log("Sending email:", emailData)

      toast({
        title: "Meeting Scheduled Successfully!",
        description: `Your meeting is scheduled for ${selectedDay}, ${format(date, "PPPP")} at ${time}. A confirmation email will be sent to you shortly.`,
      })

      setDate(undefined)
      setTime("")
      setName("")
      setEmail("")
      setMessage("")
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to schedule meeting. Please try again.",
        variant: "destructive"
      })
    }
  }

  const availableDays = Array.from({ length: 30 }, (_, i) => 
    addDays(startOfWeek(new Date()), i)
  )

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn("max-w-md mx-auto bg-white rounded-xl shadow-lg p-6", className)}
    >
      <h2 className="text-2xl font-bold mb-6 text-center">Schedule a Meeting</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="block text-sm font-medium">Select Date</label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? `${daysOfWeek[date.getDay()]}, ${format(date, "PPPP")}` : "Pick a date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
                disabled={(date) => {
                  const today = new Date()
                  today.setHours(0, 0, 0, 0)
                  return date < today
                }}
                className="rounded-md border"
              />
            </PopoverContent>
          </Popover>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Select Time</label>
          <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto p-2">
            {timeSlots.map((slot) => (
              <Button
                key={slot}
                type="button"
                variant={time === slot ? "default" : "outline"}
                className={cn(
                  "text-sm",
                  time === slot && "bg-blue-500 text-white hover:bg-blue-600"
                )}
                onClick={() => setTime(slot)}
              >
                <Clock className="mr-2 h-4 w-4" />
                {slot}
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
            placeholder="Enter your name"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
            placeholder="Enter your email"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-medium">Message (Optional)</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            rows="3"
            placeholder="Any additional information..."
          />
        </div>

        <Button 
          type="submit" 
          className="w-full glow-button text-white transition-all duration-300 hover:shadow-lg"
        >
          Schedule Meeting
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </form>
    </motion.div>
  )
}

export default BookingCalendar