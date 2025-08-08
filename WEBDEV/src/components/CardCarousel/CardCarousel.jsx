import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import { SparklesIcon } from "lucide-react";

// Swiper styles
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Custom CSS
import "./CardCarousel.css";

const CardCarousel = ({ projects = [] }) => {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const sectionRef = React.useRef(null);
  const [isVisible, setIsVisible] = React.useState(true); // Set to true by default
  
  const handleSlideChange = (swiper) => {
    setActiveIndex(swiper.realIndex);
  };
  
  // Set up intersection observer on mount
  React.useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <motion.section 
      ref={sectionRef}
      className="carousel-section"
      initial="visible"
      animate="visible"
      variants={containerVariants}
      style={{ display: 'block', opacity: 1 }}
    >
      <div className="carousel-container">
        <motion.div className="carousel-header" variants={itemVariants}>
          <h3>Our Work</h3>
          <p className="emphasized">Explore our portfolio of exceptional projects</p>
        </motion.div>
        
        <motion.div variants={itemVariants} style={{ position: 'relative' }}>
          <Swiper
            effect={"coverflow"}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={"auto"}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 2.5,
              slideShadows: false,
            }}
            pagination={{
              clickable: true,
            }}
            navigation={false}
            modules={[EffectCoverflow, Autoplay]}
            className="luxury-swiper"
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            onSlideChange={handleSlideChange}
            breakpoints={{
              320: {
                slidesPerView: 1,
                spaceBetween: 20,
                coverflowEffect: {
                  rotate: 0,
                  stretch: 0,
                  depth: 100,
                  modifier: 2.5,
                  slideShadows: false,
                },
              },
              768: {
                slidesPerView: 2,
                spaceBetween: 30,
                coverflowEffect: {
                  rotate: 0,
                  stretch: 0,
                  depth: 100,
                  modifier: 2.5,
                  slideShadows: false,
                },
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 40,
                coverflowEffect: {
                  rotate: 0,
                  stretch: 0,
                  depth: 100,
                  modifier: 2.5,
                  slideShadows: false,
                },
              },
            }}
          >
            <AnimatePresence>
              {projects.map((project, index) => (
                <SwiperSlide 
                  key={index} 
                  className={`carousel-slide ${index === activeIndex ? 'active-slide' : ''}`}
                >
                  <motion.div 
                    className="project-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <div className="image-wrapper">
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        loading="lazy"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/600x400/1a1a2e/ffffff?text=Image+Not+Found';
                        }}
                      />
                      {project.category && (
                        <div className="project-category">
                          <span>{project.category}</span>
                        </div>
                      )}
                    </div>
                    <div className="project-info">
                      <div className="project-header">
                        <h4 className="project-title">{project.title}</h4>
                        <div className="project-badge">
                          <SparklesIcon size={16} />
                          <span>Featured</span>
                        </div>
                      </div>
                      <p className="project-description">{project.description}</p>
                    </div>
                  </motion.div>
                </SwiperSlide>
              ))}
            </AnimatePresence>
          </Swiper>

          {/* Navigation arrows removed for minimalistic design */}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default CardCarousel;
