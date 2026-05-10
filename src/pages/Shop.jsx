import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Shop = () => {
  const { category: urlCategory } = useParams();
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (urlCategory) {
      // Capitalize first letter to match data categories (e.g. 'clothing' -> 'Clothing')
      const formattedCategory = urlCategory.charAt(0).toUpperCase() + urlCategory.slice(1);
      setFilter(formattedCategory);
    } else {
      setFilter('All');
    }
  }, [urlCategory]);

  const categories = ['All', 'Accessories', 'Shoes', 'Electronics', 'Clothing'];


  const filteredProducts = products.filter(p => {
    const matchesCategory = filter === 'All' || p.category === filter;
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <main>
      {/* BreadCrumb Start*/}
      <section className="breadcrumb-area mt-15">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <nav aria-label="breadcrumb">
                <ol className="breadcrumb">
                  <li className="breadcrumb-item"><a href="/">Home</a></li>
                  <li className="breadcrumb-item active" aria-current="page">Shop</li>
                </ol>
              </nav>
              <h5>Shop</h5>
            </div>
          </div>
        </div>
      </section>

      {/* Category Search Start */}
      <section className="search">
        <div className="container">
          <div className="row justify-content-center">
            <div className="search-wrapper">
              <form className="search-wrapper-box" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="text" 
                  placeholder="Search Here." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button className="btn bg-primary" type="submit">SEARCH</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Category item start */}
      <section className="categoryitem">
        <div className="container">
          <div className="row justify-content-center">
            <div className="categoryitem-wrapper">
              <div className="categoryitem-wrapper-itembox">
                <h6>Category</h6>
                <select className="nice-select" onChange={(e) => setFilter(e.target.value)} value={filter}>
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
              <div className="categoryitem-wrapper-itembox">
                <h6>Brand</h6>
                <select className="nice-select">
                  <option value="all">All Brands</option>
                  <option value="nike">Nike</option>
                  <option value="adidas">Adidas</option>
                  <option value="puma">Puma</option>
                </select>
              </div>
              <div className="categoryitem-wrapper-price">
                <h6>Price</h6>
                <form className="price-item" onSubmit={(e) => e.preventDefault()}>
                  <input type="number" placeholder="$ Min" />
                  <span>|</span>
                  <input type="number" placeholder="$ Max" />
                </form>
              </div>
              <div className="categoryitem-wrapper-itembox">
                <h6>Sort By</h6>
                <select className="nice-select">
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Product Start */}
      <section className="populerproduct bg-white p-0 shop-product">
        <div className="container">
          <div className="row">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <div className="col-md-3 col-sm-6 mb-4" key={product.id}>
                  <ProductCard product={product} />
                </div>
              ))
            ) : (
              <div className="col-12 text-center py-5">
                <h3>No products found</h3>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Pagination Start */}
      <section className="pagination">
        <div className="container">
          <div className="row justify-content-center">
            <div className="pagination-group">
              <a href="#!-1" className="p_prev">
                <svg xmlns="http://www.w3.org/2000/svg" width="9.414" height="16.828" viewBox="0 0 9.414 16.828">
                  <path d="M20.5,23l-7-7,7-7" transform="translate(-12.5 -7.586)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                </svg>
              </a>
              <a href="#!1" className="cdp_i active">01</a>
              <a href="#!2" className="cdp_i">02</a>
              <a href="#!3" className="cdp_i">03</a>
              <a href="#!4" className="cdp_i">...</a>
              <a href="#!5" className="cdp_i">658</a>
              <a href="#!+1" className="p_next">
                <svg xmlns="http://www.w3.org/2000/svg" width="9.414" height="16.829" viewBox="0 0 9.414 16.829">
                  <g transform="translate(1.414 15.414) rotate(-90)">
                    <path d="M1474.286,26.4l7,7,7-7" transform="translate(-1474.286 -26.4)" fill="none" stroke="#1a2224" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
                  </g>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Shop;

