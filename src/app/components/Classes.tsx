import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { Clock, Users, Zap, Moon, UserCircle } from "lucide-react";

export function Classes() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const classes = [
    {
      icon: Users,
      title: "Beginner Yoga",
      duration: "60 min",
      level: "Beginner",
      description: "Sempurna untuk pemula yang ingin memulai perjalanan yoga mereka. Pelajari dasar-dasar pose dan teknik pernapasan.",
      color: "from-green-400 to-green-600",
    },
    {
      icon: Zap,
      title: "Power Yoga",
      duration: "75 min",
      level: "Intermediate",
      description: "Latihan yang dinamis dan menantang untuk membangun kekuatan, stamina, dan fleksibilitas.",
      color: "from-orange-400 to-orange-600",
    },
    {
      icon: Moon,
      title: "Meditation & Relaxation",
      duration: "45 min",
      level: "All Levels",
      description: "Sesi meditasi dan relaksasi untuk menenangkan pikiran dan mengurangi stres.",
      color: "from-purple-400 to-purple-600",
    },
    {
      icon: Users,
      title: "Group Classes",
      duration: "60 min",
      level: "All Levels",
      description: "Bergabunglah dengan komunitas dan rasakan energi positif dari latihan bersama.",
      color: "from-blue-400 to-blue-600",
    },
    {
      icon: UserCircle,
      title: "Private Sessions",
      duration: "60 min",
      level: "Customized",
      description: "Sesi pribadi yang disesuaikan dengan kebutuhan dan tujuan Anda.",
      color: "from-pink-400 to-pink-600",
    },
  ];

  return (
    <section id="classes" ref={ref} className="py-20 bg-[--yoga-beige]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[--yoga-green] mb-4">
            Classes & Programs
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Pilih kelas yang sesuai dengan level dan kebutuhan Anda
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {classes.map((classItem, index) => (
            <motion.div
              key={classItem.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`h-2 bg-gradient-to-r ${classItem.color}`}></div>
              
              <div className="p-8">
                <div className={`w-16 h-16 bg-gradient-to-r ${classItem.color} rounded-full flex items-center justify-center mb-6`}>
                  <classItem.icon className="w-8 h-8 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-[--yoga-green] mb-3">
                  {classItem.title}
                </h3>

                <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{classItem.duration}</span>
                  </div>
                  <div className="px-3 py-1 bg-[--yoga-beige] rounded-full">
                    {classItem.level}
                  </div>
                </div>

                <p className="text-gray-600 mb-6">{classItem.description}</p>

                <a
                  href="#schedule"
                  className="inline-block bg-[--yoga-green] text-white px-6 py-3 rounded-full hover:bg-[--yoga-green-light] transition-colors"
                >
                  Book This Class
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
