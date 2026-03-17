import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import Slider from "react-slick";
import { Quote } from "lucide-react";

export function Testimonials() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const testimonials = [
    {
      name: "Siti Rahayu",
      role: "Member sejak 2023",
      text: "Energik Power Yoga telah mengubah hidup saya! Saya merasa lebih sehat, lebih kuat, dan lebih tenang. Instrukturnya sangat profesional dan ramah.",
      rating: 5,
    },
    {
      name: "Budi Santoso",
      role: "Member sejak 2022",
      text: "Sebagai pemula, saya merasa sangat disambut dengan baik. Kelas-kelasnya terstruktur dengan baik dan sangat membantu saya memahami yoga dari dasar.",
      rating: 5,
    },
    {
      name: "Dewi Lestari",
      role: "Member sejak 2024",
      text: "Studio yang sangat nyaman dengan komunitas yang luar biasa. Power Yoga classes-nya sangat menantang tapi sangat memuaskan!",
      rating: 5,
    },
    {
      name: "Ahmad Wijaya",
      role: "Member sejak 2023",
      text: "Setelah 6 bulan berlatih di sini, fleksibilitas saya meningkat drastis dan stres kerja berkurang. Highly recommended!",
      rating: 5,
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <section id="testimonials" ref={ref} className="py-20 bg-[--yoga-green] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            What Our Members Say
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Dengar langsung dari anggota kami tentang pengalaman mereka
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Slider {...settings}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className="px-4">
                <div className="bg-white rounded-2xl p-8 shadow-xl h-full">
                  <Quote className="w-12 h-12 text-[--yoga-orange] mb-4" />
                  
                  <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                    "{testimonial.text}"
                  </p>

                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg
                        key={i}
                        className="w-5 h-5 text-[--yoga-gold]"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <div className="border-t border-gray-200 pt-4">
                    <p className="font-bold text-[--yoga-green]">{testimonial.name}</p>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </motion.div>
      </div>
    </section>
  );
}