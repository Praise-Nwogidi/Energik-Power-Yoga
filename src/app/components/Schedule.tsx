import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { useState } from "react";
import { Calendar, Clock } from "lucide-react";

export function Schedule() {
  const [ref, isInView] = useInView({ threshold: 0.2 });
  const [selectedDay, setSelectedDay] = useState("Monday");

  const schedule = {
    Monday: [
      { time: "06:00 - 07:00", class: "Morning Flow", instructor: "Sari Dewi", available: true },
      { time: "09:00 - 10:15", class: "Power Yoga", instructor: "Budi Santoso", available: true },
      { time: "17:00 - 18:00", class: "Beginner Yoga", instructor: "Rina Wijaya", available: true },
      { time: "18:30 - 19:30", class: "Meditation", instructor: "Ahmad Malik", available: true },
    ],
    Tuesday: [
      { time: "06:00 - 07:00", class: "Morning Flow", instructor: "Sari Dewi", available: true },
      { time: "10:00 - 11:00", class: "Gentle Yoga", instructor: "Dewi Lestari", available: true },
      { time: "17:00 - 18:15", class: "Power Yoga", instructor: "Budi Santoso", available: false },
      { time: "19:00 - 20:00", class: "Restorative Yoga", instructor: "Rina Wijaya", available: true },
    ],
    Wednesday: [
      { time: "06:00 - 07:00", class: "Morning Flow", instructor: "Sari Dewi", available: true },
      { time: "09:00 - 10:15", class: "Power Yoga", instructor: "Budi Santoso", available: true },
      { time: "17:00 - 18:00", class: "Beginner Yoga", instructor: "Rina Wijaya", available: true },
      { time: "18:30 - 19:30", class: "Meditation", instructor: "Ahmad Malik", available: true },
    ],
    Thursday: [
      { time: "06:00 - 07:00", class: "Morning Flow", instructor: "Sari Dewi", available: true },
      { time: "10:00 - 11:00", class: "Gentle Yoga", instructor: "Dewi Lestari", available: true },
      { time: "17:00 - 18:15", class: "Power Yoga", instructor: "Budi Santoso", available: true },
      { time: "19:00 - 20:00", class: "Restorative Yoga", instructor: "Rina Wijaya", available: true },
    ],
    Friday: [
      { time: "06:00 - 07:00", class: "Morning Flow", instructor: "Sari Dewi", available: true },
      { time: "09:00 - 10:15", class: "Power Yoga", instructor: "Budi Santoso", available: true },
      { time: "17:00 - 18:00", class: "Weekend Flow", instructor: "Rina Wijaya", available: true },
    ],
    Saturday: [
      { time: "08:00 - 09:30", class: "Weekend Power Yoga", instructor: "Budi Santoso", available: false },
      { time: "10:00 - 11:00", class: "Family Yoga", instructor: "Sari Dewi", available: true },
      { time: "16:00 - 17:00", class: "Meditation & Relaxation", instructor: "Ahmad Malik", available: true },
    ],
    Sunday: [
      { time: "08:00 - 09:00", class: "Sunday Morning Flow", instructor: "Dewi Lestari", available: true },
      { time: "10:00 - 11:30", class: "Wellness Workshop", instructor: "Team", available: true },
    ],
  };

  const days = Object.keys(schedule);

  return (
    <section id="schedule" ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[--yoga-green] mb-4">
            Schedule & Booking
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Pilih jadwal yang sesuai dengan waktu Anda
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Day Selector */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-6 py-3 rounded-full transition-all duration-300 whitespace-nowrap ${
                  selectedDay === day
                    ? "bg-[--yoga-green] text-white shadow-lg"
                    : "bg-[--yoga-beige] text-gray-700 hover:bg-[--yoga-gold]"
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Schedule List */}
          <div className="space-y-4">
            {schedule[selectedDay as keyof typeof schedule].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-[--yoga-beige] rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Clock className="w-5 h-5 text-[--yoga-green]" />
                      <span className="text-lg font-bold text-[--yoga-green]">
                        {item.time}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">
                      {item.class}
                    </h3>
                    <p className="text-gray-600">with {item.instructor}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-4 py-2 rounded-full text-sm ${
                        item.available
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.available ? "Available" : "Full"}
                    </span>
                    <button
                      disabled={!item.available}
                      className={`px-6 py-3 rounded-full transition-all duration-300 ${
                        item.available
                          ? "bg-[--yoga-orange] text-white hover:bg-[--yoga-green] shadow-md hover:shadow-lg transform hover:scale-105"
                          : "bg-gray-300 text-gray-500 cursor-not-allowed"
                      }`}
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 bg-[--yoga-green] rounded-3xl p-8 text-white text-center">
            <Calendar className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Book Your First Class Today</h3>
            <p className="text-lg mb-6 text-white/90">
              Dapatkan kelas pertama gratis untuk member baru!
            </p>
            <a
              href="#contact"
              className="inline-block bg-[--yoga-orange] text-white px-8 py-4 rounded-full hover:bg-white hover:text-[--yoga-green] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Contact Us to Book
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
