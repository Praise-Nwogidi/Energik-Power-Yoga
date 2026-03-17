import { motion } from "motion/react";
import { useInView } from "./hooks/useInView";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Gallery() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  const images = [
    {
      src: "https://images.unsplash.com/photo-1622587133988-70349a7942c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3R1ZGlvJTIwcGVhY2VmdWwlMjBuYXR1cmFsJTIwbGlnaHR8ZW58MXx8fHwxNzczNzEzMTA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Peaceful yoga studio",
      span: "md:col-span-2 md:row-span-2",
    },
    {
      src: "https://images.unsplash.com/photo-1764661441867-473a59a765bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncm91cCUyMHlvZ2ElMjBjbGFzcyUyMG1lZGl0YXRpb258ZW58MXx8fHwxNzczNzg0NTYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Group meditation class",
      span: "md:col-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1607909599990-e2c4778e546b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwZmxleGliaWxpdHklMjBzdHJldGNoaW5nfGVufDF8fHx8MTc3Mzc0MTAzN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Flexibility training",
      span: "md:col-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1621691223255-b89d5623df3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwc3RyZXNzJTIwcmVsaWVmJTIwcmVsYXhhdGlvbnxlbnwxfHx8fDE3NzM3ODQ1NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Stress relief session",
      span: "md:col-span-1",
    },
    {
      src: "https://images.unsplash.com/photo-1758274525946-2d3a5be67b5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b2dhJTIwd2VsbG5lc3MlMjBoZWFsdGglMjBlbmVyZ3l8ZW58MXx8fHwxNzczNzg0NTY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      alt: "Wellness and energy",
      span: "md:col-span-1",
    },
  ];

  return (
    <section id="gallery" ref={ref} className="py-20 bg-[--yoga-beige]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[--yoga-green] mb-4">
            Our Gallery
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Lihat suasana studio dan kegiatan kami
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`${image.span} relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer`}
            >
              <div className="aspect-square md:aspect-auto md:h-full">
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[--yoga-green]/0 group-hover:bg-[--yoga-green]/20 transition-colors duration-300"></div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="inline-block bg-[--yoga-green] text-white px-8 py-4 rounded-full hover:bg-[--yoga-green-light] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Visit Our Studio
          </a>
        </motion.div>
      </div>
    </section>
  );
}
