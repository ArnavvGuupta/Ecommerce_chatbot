import { FaSignInAlt, FaSearch, FaShoppingCart, FaUser, FaHeart } from "react-icons/fa"
import {
    FaShippingFast,
    FaLock,
    FaHeadset,
    FaUndo
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaLinkedinIn,
    FaYoutube
} from "react-icons/fa"
import ChatWidget from "./ChatWidget"
import Register from "./Register";
const EcommerceStore = ({ onSignIn }) => {
    const navigate = useNavigate()

    return (

        <>
            {/* ================= HEADER ================= */}


            <header className="header">
                <div className="container">

                    <div className="top-bar">

                        {/* Logo */}

                        <div className="logo">
                            Shop<span>Hub</span>
                        </div>

                        {/* Search */}

                        <div className="searchbar">

                            <FaSearch className="search-icon" />

                            <input
                                type="text"
                                placeholder="Search for furniture, electronics, fashion..."
                            />

                            <button>
                                <FaSearch />

                            </button>

                        </div>


                        {/* Right Icons */}

                        <div className="nav-icons">

                            <a href="#account" title="My Account">
                                <FaUser size={18} />
                            </a>

                            <a href="#wishlist" title="Wishlist">
                                <FaHeart size={18} />
                                <span className="badge"></span>
                            </a>

                            <a href="#cart" title="Shopping Cart">
                                <FaShoppingCart size={18} />
                                <span className="badge"></span>
                            </a>

                        </div>
                        
                        <button
                                className="signin-btn"
                                onClick={onSignIn}
                            >
                                
                                <FaSignInAlt/>
                                Sign in
                        </button>




                    </div>


                    {/* Navigation */}

                    <nav className="nav-bar">

                        <ul>

                            <li><a href="#" className="active">Home</a></li>

                            <li><a href="#">Living Room</a></li>

                            <li><a href="#">Bedroom</a></li>

                            <li><a href="#">Office</a></li>

                            <li><a href="#">Kitchen</a></li>

                            <li><a href="#">Outdoor</a></li>

                            <li><a href="#">Offers</a></li>

                        </ul>

                    </nav>

                </div>
            </header>

            {/* ================= HERO ================= */}

            <section className="hero">

                <div className="hero-content">

                    <h1>
                        Discover Premium Furniture For Every Home
                    </h1>

                    <p>
                        Shop luxury sofas, beds, office chairs, dining tables,
                        lighting, décor and much more with exclusive discounts.
                    </p>

                    <div className="hero-buttons">

                        <button className="btn-primary">
                            Shop Now
                        </button>

                        <button className="btn-secondary">
                            Explore Collection
                        </button>

                    </div>

                </div>

            </section>




            {/* Your Products Component Here */}


            {/* ================= FOOTER ================= */}
            {/* ================= CATEGORIES ================= */}

            <section className="categories">

                <div className="container">

                    <div className="categories-title">

                        <h2>Shop By Category</h2>

                        <p>
                            Find furniture for every room in your home.
                        </p>

                    </div>

                    <div className="category-grid">

                        <div className="category-card">

                            <img
                                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"
                                alt="Living Room"
                            />

                            <div className="category-overlay">

                                <div>

                                    <h3>Living Room</h3>

                                    <p>Luxury Sofas & Coffee Tables</p>

                                    <a href="#" className="category-btn">
                                        Explore
                                    </a>

                                </div>

                            </div>

                        </div>

                        <div className="category-card">

                            <img
                                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"
                                alt="Bedroom"
                            />

                            <div className="category-overlay">

                                <div>

                                    <h3>Bedroom</h3>

                                    <p>Modern Beds & Wardrobes</p>

                                    <a href="#" className="category-btn">
                                        Explore
                                    </a>

                                </div>

                            </div>

                        </div>

                        <div className="category-card">

                            <img
                                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800"
                                alt="Office"
                            />

                            <div className="category-overlay">

                                <div>

                                    <h3>Office</h3>

                                    <p>Work From Home Setup</p>

                                    <a href="#" className="category-btn">
                                        Explore
                                    </a>

                                </div>

                            </div>

                        </div>

                        <div className="category-card">

                            <img
                                src="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800"
                                alt="Kitchen"
                            />

                            <div className="category-overlay">

                                <div>

                                    <h3>Kitchen</h3>

                                    <p>Modern Kitchen Furniture</p>

                                    <a href="#" className="category-btn">
                                        Explore
                                    </a>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= FEATURES ================= */}

            <section className="features">
                <div className="container">

                    <div className="features-container">

                        <div className="feature-card">
                            <div className="feature-icon">
                                <FaShippingFast />
                            </div>
                            <h3>Free Shipping</h3>
                            <p>Free delivery on all orders above $99.</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <FaLock />
                            </div>
                            <h3>Secure Payment</h3>
                            <p>100% secure payment with encrypted checkout.</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <FaHeadset />
                            </div>
                            <h3>24/7 Support</h3>
                            <p>Our team is available anytime to assist you.</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">
                                <FaUndo />
                            </div>
                            <h3>Easy Returns</h3>
                            <p>30-day hassle-free return policy.</p>
                        </div>

                    </div>

                </div>
            </section>

            {/* ================= PRODUCTS ================= */}

            {/* ================= PRODUCTS ================= */}

            <section className="products">

                <div className="container">

                    <h2>Featured Products</h2>

                    <p className="products-subtitle">
                        Discover our most loved furniture collection.
                    </p>

                    <div className="products-grid">

                        {/* PRODUCT 1 */}

                        <div className="product-card">

                            <div className="product-image">

                                <img
                                    src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700"
                                    alt="Luxury Sofa"
                                />

                                <div className="discount">20% OFF</div>

                                <div className="wishlist">❤</div>

                            </div>

                            <div className="product-info">

                                <div className="product-category">Living Room</div>

                                <h3 className="product-title">Luxury Sofa</h3>

                                <p className="product-description">
                                    Premium velvet sofa with wooden finish and extra comfort.
                                </p>

                                <div className="rating">⭐⭐⭐⭐⭐ (124)</div>

                                <div className="price">
                                    <span className="new-price">$499</span>
                                    <span className="old-price">$699</span>
                                </div>

                                <button className="add-cart">
                                    Add To Cart
                                </button>

                            </div>

                        </div>

                        {/* PRODUCT 2 */}

                        <div className="product-card">

                            <div className="product-image">

                                <img
                                    src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=700"
                                    alt="Modern Bed"
                                />

                                <div className="discount">15% OFF</div>

                                <div className="wishlist">❤</div>

                            </div>

                            <div className="product-info">

                                <div className="product-category">Bedroom</div>

                                <h3 className="product-title">Modern King Bed</h3>

                                <p className="product-description">
                                    Elegant king-size bed with premium wooden craftsmanship.
                                </p>

                                <div className="rating">⭐⭐⭐⭐⭐ (89)</div>

                                <div className="price">
                                    <span className="new-price">$799</span>
                                    <span className="old-price">$950</span>
                                </div>

                                <button className="add-cart">
                                    Add To Cart
                                </button>

                            </div>

                        </div>

                        {/* PRODUCT 3 */}

                        <div className="product-card">

                            <div className="product-image">

                                <img
                                    src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700"
                                    alt="Office Chair"
                                />

                                <div className="discount">30% OFF</div>

                                <div className="wishlist">❤</div>

                            </div>

                            <div className="product-info">

                                <div className="product-category">Office</div>

                                <h3 className="product-title">Executive Chair</h3>

                                <p className="product-description">
                                    Ergonomic office chair designed for maximum productivity.
                                </p>

                                <div className="rating">⭐⭐⭐⭐⭐ (176)</div>

                                <div className="price">
                                    <span className="new-price">$189</span>
                                    <span className="old-price">$249</span>
                                </div>

                                <button className="add-cart">
                                    Add To Cart
                                </button>

                            </div>

                        </div>

                        {/* PRODUCT 4 */}

                        <div className="product-card">

                            <div className="product-image">

                                <img
                                    src="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=700"
                                    alt="Dining Table"
                                />

                                <div className="discount">25% OFF</div>

                                <div className="wishlist">❤</div>

                            </div>

                            <div className="product-info">

                                <div className="product-category">Dining</div>

                                <h3 className="product-title">Dining Table Set</h3>

                                <p className="product-description">
                                    6-seater premium dining table made from solid wood.
                                </p>

                                <div className="rating">⭐⭐⭐⭐⭐ (152)</div>

                                <div className="price">
                                    <span className="new-price">$599</span>
                                    <span className="old-price">$799</span>
                                </div>

                                <button className="add-cart">
                                    Add To Cart
                                </button>

                            </div>

                        </div>

                    </div>

                </div>
                <footer className="footer">

                    <div className="container">

                        {/* Newsletter */}

                        <div className="footer-newsletter">
                            <div>
                                <h2>Stay Updated</h2>
                                <p>Subscribe to receive offers, new arrivals and exclusive discounts.</p>
                            </div>


                            <div className="newsletter-box">

                                <input
                                    type="email"
                                    placeholder="Enter your email"
                                />

                                <button>
                                    Subscribe
                                </button>

                            </div>

                        </div>

                        <hr />

                        {/* Footer Columns */}

                        <div className="footer-content">

                            <div className="footer-column">

                                <h3>ShopHub</h3>

                                <p>
                                    Premium furniture and home décor designed
                                    for modern living.
                                </p>

                            </div>

                            <div className="footer-column">

                                <h3>Shop</h3>

                                <ul>

                                    <li><a href="/">Living Room</a></li>

                                    <li><a href="/">Bedroom</a></li>

                                    <li><a href="/">Office</a></li>

                                    <li><a href="/">Dining</a></li>

                                    <li><a href="/">Outdoor</a></li>

                                </ul>

                            </div>

                            <div className="footer-column">

                                <h3>Customer Care</h3>

                                <ul>

                                    <li><a href="/">Contact Us</a></li>

                                    <li><a href="/">FAQs</a></li>

                                    <li><a href="/">Shipping</a></li>

                                    <li><a href="/">Returns</a></li>

                                    <li><a href="/">Track Order</a></li>

                                </ul>

                            </div>

                            <div className="footer-column">

                                <h3>Company</h3>

                                <ul>

                                    <li><a href="/">About</a></li>

                                    <li><a href="/">Blog</a></li>

                                    <li><a href="/">Privacy Policy</a></li>

                                    <li><a href="/">Terms & Conditions</a></li>

                                </ul>

                            </div>

                            <div className="footer-column">

                                <h3>Follow Us</h3>

                                <div className="social-icons">

                                    <a href="/"><FaFacebookF /></a>

                                    <a href="/"><FaInstagram /></a>

                                    <a href="/"><FaTwitter /></a>

                                    <a href="/"><FaLinkedinIn /></a>

                                    <a href="/"><FaYoutube /></a>

                                </div>

                            </div>

                        </div>

                        <hr />

                        {/* Bottom */}

                        <div className="footer-bottom">

                            <p>

                                © {new Date().getFullYear()} ShopHub. All Rights Reserved.

                            </p>

                            <div className="payment-methods">

                                <span><img src="https://i.pinimg.com/originals/0b/08/7c/0b087c9ad51a5c0a3afd57a05ebe4bee.png" width={80}/></span>

                                <span><img src="https://th.bing.com/th/id/OIP.5JQOKnSWaJLCnmsdS-fHVQHaE8?w=257&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3" width={60}/></span>

                                <span><img src="https://freepngimg.com/thumb/paypal/2-2-paypal-logo-transparent-png.png" width={70}/></span>

                                <span><img src="https://tse3.mm.bing.net/th/id/OIP.OxvYhm9rOQ5YaPNrn4vhEgHaDt?r=0&rs=1&pid=ImgDetMain&o=7&rm=3" width={70}/></span>

                            </div>

                        </div>

                    </div>

                </footer>

            </section>

            <ChatWidget />
        </>
    )
}
export default EcommerceStore
