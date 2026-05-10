import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { motion } from 'framer-motion';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

import bannerImg from '../assets/img/banner.jpg';
import brand1 from '../assets/img/brand/01.png';
import brand2 from '../assets/img/brand/02.png';
import brand3 from '../assets/img/brand/03.png';
import brand4 from '../assets/img/brand/04.png';
import brand5 from '../assets/img/brand/05.png';
import medicineImg from '../assets/img/feature/medicine.jpg';

// Category Images
import cat1 from '../assets/img/categorys/tree dasher.jpg';
import cat2 from '../assets/img/categorys/wool-shoe.jpg';
import cat3 from '../assets/img/categorys/jumper.jpg';
import cat4 from '../assets/img/categorys/iphone.jpg';
import cat5 from '../assets/img/categorys/drone.jpg';
import cat6 from '../assets/img/categorys/headphone.jpg';
import cat7 from '../assets/img/categorys/chosma.jpg';

const Home = () => {
  const featuredProducts = products.filter(p => p.featured);
  const popularProducts = products.filter(p => p.popular);

  const categories = [
    { id: 1, name: 'Clothing', count: 480, img: cat3 },
    { id: 2, name: 'Shoes', count: 40, img: cat2 },
    { id: 3, name: 'Accessories', count: 75, img: cat1 },
    { id: 4, name: 'Electronics', count: 12, img: cat4 },
  ];

  const reviews = [
    { id: 1, text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.", name: "Ryan Ford", role: "Content Writer" },
    { id: 2, text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.", name: "Tyler Wood", role: "Fashion Designer" },
    { id: 3, text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.", name: "Ryan Ford", role: "Content Writer" },
    { id: 4, text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.", name: "Tyler Wood", role: "Fashion Designer" },
  ];

  return (
    <main>
      {/* Banner Area Start */}
      <section className="banner-area">
        <div className="container">
          <div className="row align-items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="col-lg-6 order-2 order-lg-1"
            >
              <div className="banner-area__content">
                <h2>Premium care for premium people.</h2>
                <p>Not ready for a subscription? Shop all a la carté skin, hair, and body care.</p>
                <Link className="btn bg-primary" to="/shop">Shop Now</Link>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="col-lg-6 order-1 order-lg-2"
            >
              <div className="banner-area__img">
                <img src={bannerImg} alt="banner" className="img-fluid" />
              </div>
            </motion.div>
          </div>
          <div className="row">
            <div className="col-sm-12">
              <div className="brand-area">
                <Swiper
                  modules={[Autoplay]}
                  spaceBetween={30}
                  slidesPerView={2}
                  autoplay={{ delay: 2500 }}
                  breakpoints={{
                    576: { slidesPerView: 3 },
                    768: { slidesPerView: 4 },
                    992: { slidesPerView: 5 },
                  }}
                >
                  {[brand1, brand2, brand3, brand4, brand5].map((brand, index) => (
                    <SwiperSlide key={index}>
                      <div className="brand-area-image">
                        <img src={brand} alt="Brand" className="img-fluid" />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section Start */}
      <section className="features">
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="section-title">
                <h2>Featured Products</h2>
              </div>
            </div>
          </div>
          <div className="features-wrapper">
            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              navigation={{
                nextEl: '.features-wrapper .next-arrow',
                prevEl: '.features-wrapper .prev-arrow',
              }}
              breakpoints={{
                576: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                992: { slidesPerView: 4 },
              }}
              className="features-active"
            >
              {featuredProducts.map(product => (
                <SwiperSlide key={product.id}>
                  <ProductCard product={product} />
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="slider-arrows">
              <div className="prev-arrow">
                <svg xmlns="http://www.w3.org/2000/svg" width="9.414" height="16.828" viewBox="0 0 9.414 16.828">
                  <path d="M20.5,23l-7-7,7-7" transform="translate(-12.5 -7.586)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div className="next-arrow">
                <svg xmlns="http://www.w3.org/2000/svg" width="9.414" height="16.828" viewBox="0 0 9.414 16.828">
                  <path d="M13.5,23l5.25-5.25.438-.437L20.5,16l-7-7" transform="translate(-12.086 -7.586)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-sm-12">
              <div className="features-morebutton text-center">
                <Link className="btn bt-glass" to="/shop">View All Products</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Area Start */}
      <section className="about-area">
        <div className="container">
          <div className="about-area-content">
            <div className="row align-items-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="col-lg-6"
              >
                <div className="about-area-content-img">
                  <img src={medicineImg} alt="medicine" className="img-fluid" />
                </div>
              </motion.div>
              <div className="col-lg-6">
                <div className="about-area-content-text">
                  <h3>Why Shop with Olog</h3>
                  <p>Fortify your hair follicles, give thinning areas some volume, and treat your body’s skin like driving your dream car off the lot.</p>
                  <div className="icon-area-content">
                    <div className="icon-area"><i className="far fa-check-circle"></i> <span>Secure Payment Method.</span></div>
                    <div className="icon-area"><i className="far fa-check-circle"></i> <span>24/7 Customers Services.</span></div>
                    <div className="icon-area"><i className="far fa-check-circle"></i> <span>Shop in 2 languages</span></div>
                    <div className="icon-area"><i className="far fa-check-circle"></i> <span>Premium quality products.</span></div>
                  </div>
                  <Link className="btn bg-primary" to="/shop">Get Started</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Product Strat */}
      <section className="populerproduct">
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="section-title">
                <h2>Popular Products</h2>
              </div>
            </div>
          </div>
          <div className="row">
            {popularProducts.map((product, index) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="col-md-4 col-sm-6 mb-4"
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categorys Section Start */}
      <section className="categorys">
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="section-title">
                <h2>Shop with top categorys</h2>
              </div>
            </div>
          </div>
          <div className="row">
            {categories.map((cat, index) => (
              <motion.div 
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="col-lg-3 col-md-4 col-sm-6 col-6"
              >
                <div className="productcategory text-center">
                  <div className="productcategory-img">
                    <Link to={`/shop/${cat.name.toLowerCase()}`}><img src={cat.img} alt={cat.name} className="img-fluid" /></Link>
                  </div>
                  <div className="productcategory-text">
                    <Link to={`/shop/${cat.name.toLowerCase()}`}>
                      <h6>{cat.name}</h6>
                      <span>{cat.count} Products</span>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="row">
            <div className="col-sm-12">
              <div className="features-morebutton text-center">
                <Link className="btn bt-glass" to="/shop">View All Categorys</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customers Review Section Start */}
      <section className="customersreview">
        <div className="container">
          <div className="row">
            <div className="col-sm-12">
              <div className="section-title">
                <h2>What Our Customers Says</h2>
              </div>
            </div>
          </div>
          <div className="customersreview-wrapper">
            <Swiper
              modules={[Navigation, Autoplay]}
              spaceBetween={30}
              slidesPerView={1}
              navigation={{
                nextEl: '.customersreview-wrapper .next-arrow',
                prevEl: '.customersreview-wrapper .prev-arrow',
              }}
              breakpoints={{
                768: { slidesPerView: 2 },
              }}
              className="customersreview-active"
            >
              {reviews.map(review => (
                <SwiperSlide key={review.id}>
                  <div className="customersreview-item">
                    <p>{review.text}</p>
                    <div className="name">
                      <h6>{review.name}</h6>
                      <span>{review.role}</span>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="slider-arrows">
              <div className="prev-arrow">
                <svg xmlns="http://www.w3.org/2000/svg" width="9.414" height="16.828" viewBox="0 0 9.414 16.828">
                  <path d="M20.5,23l-7-7,7-7" transform="translate(-12.5 -7.586)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
              <div className="next-arrow">
                <svg xmlns="http://www.w3.org/2000/svg" width="9.414" height="16.828" viewBox="0 0 9.414 16.828">
                  <path d="M13.5,23l5.25-5.25.438-.437L20.5,16l-7-7" transform="translate(-12.086 -7.586)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;

