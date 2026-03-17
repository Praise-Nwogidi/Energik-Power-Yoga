import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube } from "lucide-react";

export function Contact() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section id="contact" ref={ref} className="py-20 bg-[--yoga-beige]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[--yoga-green] mb-4">
            Location & Contact
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Kunjungi kami atau hubungi untuk informasi lebih lanjut
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-xl overflow-hidden"
          >
            <div className="h-96 bg-gradient-to-br from-[--yoga-green] to-[--yoga-green-light] flex items-center justify-center">
              <div className="text-center text-white">
                <MapPin className="w-16 h-16 mx-auto mb-4" />
                <p className="text-xl font-bold mb-2">Energik Power Yoga</p>
                <p className="text-lg">Jl. Veteran No. 123</p>
                <p className="text-lg">Malang, Jawa Timur 65111</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[--yoga-green] rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[--yoga-green] mb-2">Address</h3>
                  <p className="text-gray-700">
                    Jl. Veteran No. 123<br />
                    Malang, Jawa Timur 65111<br />
                    Indonesia
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[--yoga-orange] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[--yoga-green] mb-2">Phone</h3>
                  <p className="text-gray-700">+62 341 123 4567</p>
                  <p className="text-gray-700">+62 812 3456 7890</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[--yoga-gold] rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[--yoga-green] mb-2">Email</h3>
                  <p className="text-gray-700">info@energikpoweryoga.com</p>
                  <p className="text-gray-700">booking@energikpoweryoga.com</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-[--yoga-green] mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-12 h-12 bg-[--yoga-green] rounded-full flex items-center justify-center hover:bg-[--yoga-green-light] transition-colors"
                >
                  <Instagram className="w-6 h-6 text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-[--yoga-green] rounded-full flex items-center justify-center hover:bg-[--yoga-green-light] transition-colors"
                >
                  <Facebook className="w-6 h-6 text-white" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 bg-[--yoga-green] rounded-full flex items-center justify-center hover:bg-[--yoga-green-light] transition-colors"
                >
                  <Youtube className="w-6 h-6 text-white" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Opening Hours */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 bg-[--yoga-green] rounded-3xl p-8 text-white"
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Opening Hours</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="flex justify-between">
              <span>Senin - Jumat</span>
              <span className="font-bold">06:00 - 21:00</span>
            </div>
            <div className="flex justify-between">
              <span>Sabtu - Minggu</span>
              <span className="font-bold">08:00 - 18:00</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
