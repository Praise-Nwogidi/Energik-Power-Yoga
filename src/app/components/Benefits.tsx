import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { Waves, Sparkles, Activity, Brain } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Benefits() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const benefits = [
    {
      icon: Waves,
      title: "Improved Flexibility",
      description: "Tingkatkan fleksibilitas tubuh Anda dengan gerakan yoga yang terpandu",
      image: "https://images.unsplash.com/photo-1607909599990-e2c4778e546b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwZmxleGliaWxpdHklMjBzdHJldGNoaW5nfGVufDF8fHx8MTc3Mzc0MTAzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: Sparkles,
      title: "Stress Relief",
      description: "Lepaskan stres dan temukan ketenangan dalam setiap sesi",
      image: "https://images.unsplash.com/photo-1621691223255-b89d5623df3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3RyZXNzJTIwcmVsaWVmJTIwcmVsYXhhdGlvbnxlbnwxfHx8fDE3NzM3ODQ1NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: Activity,
      title: "Better Health & Energy",
      description: "Rasakan peningkatan energi dan kesehatan secara keseluruhan",
      image: "https://images.unsplash.com/photo-1758274525946-2d3a5be67b5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwd2VsbG5lc3MlMjBoZWFsdGglMjBlbmVyZ3l8ZW58MXx8fHwxNzczNzg0NTY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: Brain,
      title: "Mental Clarity",
      description: "Dapatkan kejernihan pikiran dan fokus yang lebih baik",
      image: "https://images.unsplash.com/photo-1758797316894-c25b94e8426a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpdGF0aW9uJTIwbWVudGFsJTIwY2xhcml0eSUyMHBlYWNlfGVufDF8fHx8MTc3Mzc4NDU2NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <section id="benefits" ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[--yoga-green] mb-4">
            Benefits of Yoga
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Rasakan manfaat luar biasa dari latihan yoga yang teratur
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-80 overflow-hidden">
                <ImageWithFallback
                  src={benefit.image}
                  alt={benefit.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <div className="w-14 h-14 bg-[--yoga-orange] rounded-full flex items-center justify-center mb-4 transform transition-transform duration-300 group-hover:scale-110">
                  <benefit.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-white/90">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
