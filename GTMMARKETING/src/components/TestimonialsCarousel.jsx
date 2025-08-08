import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import './testimonialsCarousel.css';

const TestimonialsCarousel = () => {
  const testimonials = [
    {
      quote: "I've worked with many marketing agencies before with no results. Since working with SocialSect, we're getting customers and sales every week. Can't wait to grow more. Highly recommended!",
      name: "Victoria Shiverskikh",
      company: "Undressed Boutique NYC, USA"
    },
    {
      quote: "I'm very satisfied with SocialSect managing my ad campaigns. In just our first month, my swimwear sales grew by 60%. Their professionalism and support have been amazing.",
      name: "Andreia Cardoso",
      company: "Corpo Bonito Swimwear Fl & CA, USA"
    },
    {
      quote: "SocialSect has helped me grow my business through their ad support and expertise. They have answered all my questions and kept me up to date every step of the way through the process.",
      name: "Rachael Sirigotis",
      company: "Meraeke FL, USA"
    },
    {
      quote: "We've worked with SocialSect for 20+ months. Their Meta campaigns and ad copy consistently generated quality leads for our healthcare business. Highly recommend their skills and expertise!",
      name: "Dr. Adam Y. Goldman, MD",
      company: "Owner, New York Metro Vein"
    },
    {
      quote: "Working with SocialSect was exceptional. Their sharp business sense, marketing expertise, and communication optimized our funnel and delivered results. Highly recommend their innovative approach!",
      name: "Edward Meyman",
      company: "FERZ CONSULTING"
    }
  ];

  return (
    <section className="testimonials-carousel">
      <div className="container">
        <div className="section-header">
          <h3>Turning cold leads into patients: real stories from our clients</h3>
        </div>
        
        <Swiper
          effect={'coverflow'}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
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
            nextEl: '.testimonials-swiper-button-next',
            prevEl: '.testimonials-swiper-button-prev',
          }}
          modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
          className="testimonials-swiper"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className="testimonial-slide">
              <div className="testimonial-card">
                <div className="quote-icon">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" fill="currentColor"/>
                  </svg>
                </div>
                <p className="testimonial-quote">"{testimonial.quote}"</p>
                <div className="testimonial-author">
                  <strong className="author-name">{testimonial.name}</strong>
                  <small className="author-company">{testimonial.company}</small>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        
        <div className="testimonials-swiper-button-prev"></div>
        <div className="testimonials-swiper-button-next"></div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;
