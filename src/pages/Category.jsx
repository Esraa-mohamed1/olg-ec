import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// Category Images
import cat1 from '../assets/img/categorys/tree dasher.jpg';
import cat2 from '../assets/img/categorys/wool-shoe.jpg';
import cat3 from '../assets/img/categorys/jumper.jpg';
import cat4 from '../assets/img/categorys/iphone.jpg';

const Category = () => {
  const categories = [
    { id: 1, name: 'Clothing', count: 480, img: cat3 },
    { id: 2, name: 'Shoes', count: 40, img: cat2 },
    { id: 3, name: 'Accessories', count: 75, img: cat1 },
    { id: 4, name: 'Electronics', count: 12, img: cat4 },
  ];

  return (
    <main>
      <section className="breadcrumb-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><Link to="/">Home</Link></li>
                  <li className="breadcrumb-item active" aria-current="page">Categories</li>
                </ol>
              </nav>
              <h5>All Categories</h5>
            </div>
          </div>
        </div>
      </section>

      <section className="categorys section-padding">
        <div className="container">
          <div className="row">
            {categories.map((cat, index) => (
              <motion.div 
                key={cat.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="col-lg-3 col-md-4 col-sm-6 mb-4"
              >
                <div className="productcategory text-center">
                  <div className="productcategory-img">
                    <Link to={`/shop/${cat.name.toLowerCase()}`}>
                      <img src={cat.img} alt={cat.name} className="img-fluid" />
                    </Link>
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
        </div>
      </section>
    </main>
  );
};

export default Category;
