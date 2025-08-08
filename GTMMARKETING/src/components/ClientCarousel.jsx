import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import './clientCarousel.css';

const ClientCarousel = ({ images = [], autoplayDelay = 2500 }) => {
  // Brand logos
  const defaultImages = [
    { src: '/badia.png', alt: 'Badia', url: 'https://drbadia.com' },
    { src: '/interface clinic.png', alt: 'Interface Clinic', url: 'http://interfaceclinic.co.uk/' },
    { src: '/metrovein.png', alt: 'MetroVein', url: 'https://www.nymetrovein.com/' },
    { src: '/miamishoulderinstitute.webp', alt: 'Miami Shoulder Institute', url: 'http://miamishoulderinstitute.com/' },
    { src: '/parie.png', alt: 'Parie', url: 'https://pariemedspa.com/' },
  ];

  const displayImages = images.length > 0 ? images : defaultImages;

  return (
    <section className="client-carousel-section">
      <div className="section-header">
        <h2>Trusted by Industry Leaders</h2>
        <p>Founders who chose results over promises</p>
      </div>
      
      <div className="carousel-container">
        <Swiper
          spaceBetween={30}
          autoplay={{
            delay: autoplayDelay,
            disableOnInteraction: false,
          }}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
          loop={true}
          slidesPerView="auto"
          coverflowEffect={{
            rotate: 0,
            stretch: 0,
            depth: 100,
            modifier: 2.5,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          navigation={{
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          }}
          modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
          className="client-swiper"
        >
          {displayImages.map((image, index) => (
            <SwiperSlide key={index} className="client-slide">
              <a 
                href={image.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="client-link"
              >
                <div className="client-image-container">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="client-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300/1a1a1a/ffffff?text=Client+Logo';
                    }}
                  />
                </div>
              </a>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ClientCarousel;
