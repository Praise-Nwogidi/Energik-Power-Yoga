import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Community() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section id="community" ref={ref} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-[--yoga-green] mb-6">
              Join Our Community
            </h2>
            <p className="text-xl text-gray-700 mb-6 leading-relaxed">
              Ratusan anggota telah bergabung dengan Energik Power Yoga dan merasakan 
              transformasi luar biasa dalam kesehatan dan kehidupan mereka.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[--yoga-orange] rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-bold">✓</span>
                </div>
                <p className="text-lg text-gray-700">Komunitas yang ramah dan mendukung</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[--yoga-orange] rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-bold">✓</span>
                </div>
                <p className="text-lg text-gray-700">Instruktur berpengalaman dan bersertifikat</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[--yoga-orange] rounded-full flex items-center justify-center">
                  <span className="text-white text-xl font-bold">✓</span>
                </div>
                <p className="text-lg text-gray-700">Lingkungan yang nyaman dan inspiratif</p>
              </div>
            </div>
            <a
              href="#schedule"
              className="inline-block bg-[--yoga-green] text-white px-8 py-4 rounded-full hover:bg-[--yoga-green-light] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Join Us Today
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758798469179-dea5d63257ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwY29tbXVuaXR5JTIwcGVvcGxlJTIwc21pbGluZ3xlbnwxfHx8fDE3NzM3ODQ1NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Yoga community at Energik Power Yoga"
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Floating Stats */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="absolute -bottom-8 -left-8 bg-white rounded-2xl shadow-xl p-6"
            >
              <div className="text-center">
                <p className="text-4xl font-bold text-[--yoga-green]">500+</p>
                <p className="text-gray-600">Happy Members</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -top-8 -right-8 bg-[--yoga-orange] rounded-2xl shadow-xl p-6"
            >
              <div className="text-center text-white">
                <p className="text-4xl font-bold">1000+</p>
                <p className="text-white/90">Classes Done</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
