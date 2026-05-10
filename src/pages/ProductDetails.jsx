import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Thumbs, Autoplay } from 'swiper/modules';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

// Detail Images
import d1 from '../assets/img/product-deatils/1-big-mage.jpg';
import d2 from '../assets/img/product-deatils/2-big-image.jpg';
import d3 from '../assets/img/product-deatils/3-big-image.jpg';
import d4 from '../assets/img/product-deatils/4-big-image.jpg';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart, addToWishlist } = useCart();
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('color-1');
  const [quantity, setQuantity] = useState(1);

  const product = products.find(p => p.id === parseInt(id)) || products[0];
  const featuredProducts = products.filter(p => p.featured);

  const detailImages = [d1, d2, d3, d4];

  return (
    <main>
      {/* Breadcrumb Area Start */}
      <section className="breadcrumb-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                  <li className="breadcrumb-item"><Link to="/shop">Shop</Link></li>
                  <li className="breadcrumb-item active" aria-current="page">Product Detail</li>
                </ol>
              </nav>
              <h5>Detail</h5>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Area Start */}
      <section className="product">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 col-md-5 col-12">
              <div className="product-slider">
                <Swiper
                  style={{
                    '--swiper-navigation-color': '#fff',
                    '--swiper-pagination-color': '#fff',
                  }}
                  spaceBetween={10}
                  navigation={true}
                  thumbs={{ swiper: thumbsSwiper }}
                  modules={[Navigation, Pagination, Thumbs]}
                  className="product-main-slider"
                >
                  {detailImages.map((img, index) => (
                    <SwiperSlide key={index}>
                      <img src={img} alt="Product" className="img-fluid" />
                    </SwiperSlide>
                  ))}
                </Swiper>
                <Swiper
                  onSwiper={setThumbsSwiper}
                  spaceBetween={10}
                  slidesPerView={4}
                  freeMode={true}
                  watchSlidesProgress={true}
                  modules={[Navigation, Pagination, Thumbs]}
                  className="product-thumb-slider mt-3"
                >
                  {detailImages.map((img, index) => (
                    <SwiperSlide key={index}>
                      <img src={img} alt="Thumb" className="img-fluid" />
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            </div>
            <div className="col-lg-6 col-md-7 col-12">
              <div className="product-pricelist">
                <h2>{product.title}</h2>
                <div className="product-pricelist-ratting">
                  <div className="price">
                    <span>${product.price}</span> {product.oldPrice && <del>${product.oldPrice}</del>}
                  </div>
                  <div className="star">
                    <ul>
                      <li><i className="fas fa-star"></i></li>
                      <li><i className="fas fa-star"></i></li>
                      <li><i className="fas fa-star"></i></li>
                      <li><i className="fas fa-star"></i></li>
                      <li><i className="fas fa-star"></i></li>
                      <li>5.0</li>
                      <li className="point">(500 Rating)</li>
                    </ul>
                  </div>
                </div>
                <p>Disposable Face Masks: 3-Layers Protection, the inner layer is a soft non-woven fabric, which can absorb the moisture from the breath of the wearer. The middle layer is a melt-blown polypropylene filtration layer for better filter out the particles in the air.</p>
                <div className="product-pricelist-selector">
                  <div className="product-pricelist-selector-size">
                    <h6>Sizes</h6>
                    <div className="sizes" id="sizes">
                      {['S', 'M', 'L', 'XL', 'XXL'].map(size => (
                        <li 
                          key={size}
                          className={`sizes-all ${selectedSize === size ? 'active' : ''}`}
                          onClick={() => setSelectedSize(size)}
                        >
                          {size}
                        </li>
                      ))}
                    </div>
                  </div>
                  <div className="product-pricelist-selector-color">
                    <h6>Colors</h6>
                    <div className="colors" id="colors">
                      <li 
                        className={`colorall color-1 ${selectedColor === 'color-1' ? 'active' : ''}`}
                        onClick={() => setSelectedColor('color-1')}
                      ></li>
                      <li 
                        className={`colorall color-2 ${selectedColor === 'color-2' ? 'active' : ''}`}
                        onClick={() => setSelectedColor('color-2')}
                      ></li>
                    </div>
                  </div>
                  <div className="product-pricelist-selector-quantity">
                    <h6>quantity</h6>
                    <div className="wan-spinner wan-spinner-4">
                      <a href="javascript:void(0)" className="minus" onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="11.98" height="6.69" viewBox="0 0 11.98 6.69">
                          <path d="M1474.286,26.4l5,5,5-5" transform="translate(-1473.296 -25.41)" fill="none" stroke="#989ba7" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                        </svg>
                      </a>
                      <input type="text" value={quantity} readOnly />
                      <a href="javascript:void(0)" class="plus" onClick={() => setQuantity(quantity + 1)}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="11.98" height="6.69" viewBox="0 0 11.98 6.69">
                          <g transform="translate(10.99 5.7) rotate(180)">
                            <path d="M1474.286,26.4l5,5,5-5" transform="translate(-1474.286 -26.4)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                          </g>
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
                <div className="product-pricelist-selector-button">
                  <a className="btn cart-bg" onClick={() => addToCart({...product, quantity})}>Add to cart
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-shopping-cart"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                  </a>
                  <a className="btn bg-primary cart-hart" onClick={() => addToWishlist(product)}>
                    <svg id="Heart" xmlns="http://www.w3.org/2000/svg" width="22" height="20" viewBox="0 0 22 20">
                      <g transform="translate(1 1)">
                        <path d="M20.007,4.59a5.148,5.148,0,0,0-7.444,0L11.548,5.636,10.534,4.59a5.149,5.149,0,0,0-7.444,0,5.555,5.555,0,0,0,0,7.681L4.1,13.317,11.548,21l7.444-7.681,1.014-1.047a5.553,5.553,0,0,0,0-7.681Z" transform="translate(-1.549 -2.998)" fill="#fff" stroke="#335aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                      </g>
                    </svg>
                  </a>
                  <div className="product-pricelist-selector-button-item">
                    <div className="shipping">
                      <div className="icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="21.4" height="17.937" viewBox="0 0 21.4 17.937">
                          <g transform="translate(-0.8 -3.8)">
                            <path d="M1.5,4.5H15.112V16.3H1.5Z" fill="none" stroke="#335aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                            <path d="M24,12h3.63l2.722,2.722V19.26H24Z" transform="translate(-8.852 -3)" fill="none" stroke="#335aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                            <path d="M9.037,26.269A2.269,2.269,0,1,1,6.769,24a2.269,2.269,0,0,1,2.269,2.269Z" transform="translate(-1.185 -7.5)" fill="none" stroke="#335aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                            <path d="M28.537,26.269A2.269,2.269,0,1,1,26.269,24,2.269,2.269,0,0,1,28.537,26.269Z" transform="translate(-8.852 -7.5)" fill="none" stroke="#335aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" />
                          </g>
                        </svg>
                      </div>
                      <p>Free Shipping Cast</p>
                    </div>
                    <div className="delivery">
                      <div className="icon">
                        <svg xmlns="http://www.w3.org/2000/svg" width="17.5" height="17.5" viewBox="0 0 17.5 17.5">
                          <g transform="translate(-2.25 -2.25)">
                            <path d="M19,11a8,8,0,1,1-8-8A8,8,0,0,1,19,11Z" fill="none" stroke="#335aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                            <path d="M18,9v4.8l3.2,1.6" transform="translate(-7 -2.8)" fill="none" stroke="#335aff" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
                          </g>
                        </svg>
                      </div>
                      <p>3 Days Delivery Time</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Start */}
      <section className="features bg-lightwhite">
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
        </div>
      </section>
    </main>
  );
};

export default ProductDetails;
