import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { Award, Users, Heart, Sparkles } from "lucide-react";

export function About() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const features = [
    {
      icon: Award,
      title: "First & Largest",
      description: "Studio yoga pertama dan terbesar di Malang",
    },
    {
      icon: Users,
      title: "Community",
      description: "Ratusan anggota telah bergabung",
    },
    {
      icon: Heart,
      title: "Health & Balance",
      description: "Kesehatan, keseimbangan, dan transformasi",
    },
    {
      icon: Sparkles,
      title: "Proven Results",
      description: "Hasil nyata yang dapat Anda rasakan",
    },
  ];

  return (
    <section id="about" ref={ref} className="py-20 bg-[--yoga-beige]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[--yoga-green] mb-4">
            About Energik Power Yoga
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Tempat di mana energi bertemu dengan ketenangan, membantu Anda mentransformasi 
            kesehatan dan gaya hidup Anda.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-[--yoga-green] rounded-full flex items-center justify-center mb-6 mx-auto">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-[--yoga-green] mb-3 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Energik Power Yoga adalah lebih dari sekadar studio yoga. Kami adalah komunitas 
            yang penuh semangat, di mana setiap orang, dari pemula hingga praktisi berpengalaman, 
            dapat menemukan keseimbangan sempurna antara kekuatan, energi, dan kedamaian batin.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
