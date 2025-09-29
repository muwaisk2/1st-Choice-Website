import React, { useEffect, useState } from "react";
import { FaBolt, FaShieldAlt, FaCheckCircle, FaEnvelope, FaPhone, FaHome } from "react-icons/fa";
import Navbar from "./Navbar";
import "./App.css";

function App() {
    const [displayText, setDisplayText] = useState("");
    const [index, setIndex] = useState(0);
    const [deleting, setDeleting] = useState(false);

    const messages = [
        "Affordable Prepaid Solutions",
        "Reliable Top-Ups",
        "Stay Connected Anytime",
        "Your Trusted Choice",
        "1st Choice Prepaid provides complete prepaid utility solutions, specializing in the installation and management of prepaid electricity and water sub-meters.",
        "We offer landlords, body corporates, and property managers a hassle-free system to collect utility payments upfront, eliminating debt and ensuring cash flow."
    ];

    const products = [
        { name: "BEC44PL - 09HIGH RISK/MAXIMUM SECURITY (60 - 80A)", type: "Split Unit, Hard Wired, Rail Mount", features: ["Tamper detection as standard","High supply tolerance","High temperature and humidity resistance","Tactile keypad"], meterNo: "MTR001" },
        { name: "BEC62PL", type: "Commercial Use (100A per phase)", features: ["Robust design","Split configuration","Tamper detection","Maximum security","Split unit, wired/wireless keypad","High voltage tolerance levels","Tactile keypad"], meterNo: "MTR002" },
        { name: "BEC32PL", type: "Commercial Use (100A per phase, 3 Phase)", features: ["Robust design","Tamper detection","100 Amp per phase","Tactile keypad","High voltage tolerance levels"], meterNo: "MTR003" },
        { name: "BEC23PL (T)", type: "Domestic Use (60-80A)", features: ["Single unit with built-in keypad","Easy installation","LED consumption indicator","Optional tamper protection","Tactile keypad","Robust design"], meterNo: "MTR004" },
        { name: "WBEC Wireless Meter", type: "High Risk / Maximum Security (60-80A)", features: ["Split unit - radio frequency, wireless interface","Discreet device","Can be paired with data collector","High temperature and humidity resistance","Tactile keypad"], meterNo: "MTR005" },
        { name: "66HC (250AMP)", type: "Larger Commercial/Industrial Use (250A per phase)", features: ["Rugged designs","Split meter for extra security","CT based, high current meter","Exclusive to 1st Choice Prepaid","Tactile keypad","High voltage tolerance"], meterNo: "MTR006" },
        { name: "IP68 Water Meter", type: "Domestic and Commercial", features: ["IP68 waterproof rating","Allocation of infinite or pre-negotiated daily/monthly allowance","Detects leaks (night flows)","Combines prepaid electricity and water","Controlled through a single point of sale","Exclusive to 1st Choice Prepaid"], meterNo: "MTR007" }
    ];

    // Typing effect
    useEffect(() => {
        const currentText = messages[index % messages.length];
        let typingSpeed = deleting ? 50 : 100;

        const interval = setTimeout(() => {
            if (!deleting) {
                setDisplayText(currentText.substring(0, displayText.length + 1));
                if (displayText === currentText) setTimeout(() => setDeleting(true), 1200);
            } else {
                setDisplayText(currentText.substring(0, displayText.length - 1));
                if (displayText === "") {
                    setDeleting(false);
                    setIndex(prev => prev + 1);
                }
            }
        }, typingSpeed);

        return () => clearTimeout(interval);
    }, [displayText, deleting, index]);

    // Mirror scroll effect and scroll animations
    useEffect(() => {
        const handleScroll = () => {
            // Mirror effect
            document.querySelectorAll(".mirror-text").forEach(section => {
                const rect = section.getBoundingClientRect();
                const offset = window.scrollY * 0.05;
                section.style.setProperty("--mirror-shift", `${offset}px`);
                section.style.setProperty("--mirror-opacity", Math.max(0.1, 1 - rect.top / 600));
            });

            // Scroll-triggered animations
            document.querySelectorAll(".mirror-section").forEach(section => {
                const rect = section.getBoundingClientRect();
                const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
                
                if (isVisible) {
                    section.classList.add("animate");
                }
            });
        };
        
        // Initial check for elements already in view
        handleScroll();
        
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Mail form state
    const [mailForm, setMailForm] = useState({ name: "", email: "", product: "", message: "" });
    const [errors, setErrors] = useState({});
    const [showSuccess, setShowSuccess] = useState(false);
    const [shake, setShake] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setMailForm(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: "" }));
    };

    const validate = () => {
        const newErrors = {};
        if (!mailForm.name.trim()) newErrors.name = "Name is required";
        if (!mailForm.email.trim()) newErrors.email = "Email is required";
        else if (!/^\S+@\S+\.\S+$/.test(mailForm.email)) newErrors.email = "Invalid email format";
        if (!mailForm.product.trim()) newErrors.product = "Product is required";
        return newErrors;
    };

    const handleSend = () => {
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            setShake(true);
            setTimeout(() => setShake(false), 500);
            return;
        }

        const subject = encodeURIComponent(`Inquiry about ${mailForm.product}`);
        const body = encodeURIComponent(
            `Name: ${mailForm.name}\nEmail: ${mailForm.email}\nProduct: ${mailForm.product}\n\nMessage:\n${mailForm.message}`
        );
        window.location.href = `mailto:sales@1stchoiceprepaid.co.za?subject=${subject}&body=${body}`;
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    };

    const goToMailSection = (productName) => {
        setMailForm(prev => ({ ...prev, product: productName }));
        const mailSection = document.getElementById("mail-section");
        if (mailSection) mailSection.scrollIntoView({ behavior: "smooth" });
    };

    const goToProductsSection = (productName) => {
        setMailForm(prev => ({ ...prev, product: productName }));
        const productsSection = document.getElementById("products-section");
        if (productsSection) productsSection.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div className="App">
            <Navbar />

            {/* Header */}
            <header id="home-section">
                <h1 className="title">1st Choice Prepaid</h1>
                <h2 className="subheading">
                    <span className="dynamic-text">{displayText}</span>
                    <span className="cursor">|</span>
                </h2>
                <button className="product-button" onClick={() => goToProductsSection("BEC44PL - 09HIGH RISK/MAXIMUM SECURITY (60 - 80A)")}><FaBolt /> View Our Products</button>
            </header>

            <main>
                {/* About Section */}
                <section className="mirror-section" id="about-section">
                    <div className="mirror-text small-text">
                        <h2><FaShieldAlt /> About Us</h2>
                        <p>1st Choice Prepaid specializes in the installation and management of prepaid sub metering. The company's aim is to provide a complete prepaid solution which ensures accessibility to our systems and allows the customer to be in control of the service being provided. Our main focus is customer service and customer satisfaction.</p>
                        <p>Our wide range of prepaid electricity meters offers both a metering and vending solution in one, making it a cost-effective and easy-to-use prepaid electricity solution. 1st Choice Prepaid is focused on the management and delivery of prepaid solutions for two market segments:</p>
                        <h3>Sub meter market</h3>
                        <p>Privately managed prepaid utilities for landlords, managing agents, body corporates, sectional title properties, and all sub-metering circumstances. Our prepaid meters system enables management and vending to prepaid sub meters in an online environment.</p>
                        <h3>Main meter market - Municipality</h3>
                        <p>We assist our clients living in the Municipality with the ability to move from a conventional post-paid system to the prepayment option of a main prepaid meter. The main prepaid meter replaces the conventional meter to ensure the client is in complete control of their electricity usage.</p>
                    </div>
                </section>

                {/* How It Works Section */}
                <section className="mirror-section" id="how-it-works">
                    <div className="mirror-text small-text">
                        <h2><FaBolt /> How It Works</h2>
                        <p>A prepaid sub meter is installed AFTER / downstream from the existing municipal / Eskom meter. Any number of devices can be installed provided they feed off an existing Eskom / municipality managed account. The tenant/end-user interfaces with the prepaid sub meter, paying upfront before they have access to power or water.</p>
                        <p>Funds collected through landlord-managed options are collected by the landlord/property manager and paid to Eskom or the municipality once the bill is received. Funds collected through 1st Choice-managed options are collated by 1st Choice and transferred monthly into the landlord/property manager’s nominated account along with a comprehensive vending report.</p>

                        <h3>Customer Managed</h3>
                        <p>The property owner or manager may manage issuing vouchers and collecting cash themselves. Options include:</p>
                        <ul>
                            <li><strong>Paper Tokens:</strong> Used for 1-2 meters, sold directly to tenants at a fixed rate per KWH.</li>
                            <li><strong>Scratch Cards:</strong> Used for multiple meters; sold in boxes of 100, web-based redemption system.</li>
                        </ul>

                        <h3>Self-Managed Software Option</h3>
                        <p>For large portfolios, property managers/landlords can use our in-house vending software to generate and print tokens on-site. Requires PC, printer, and internet connection. 1st Choice bills based on tokens vended.</p>

                        <h3>1st Choice Managed Vending & Revenue Collection</h3>
                        <ul>
                            <li>1st Choice collects cash on landlord’s behalf, including service fees.</li>
                            <li>Funds deposited monthly into landlord’s nominated account.</li>
                            <li>Full transaction reports provided.</li>
                            <li>Ideal for multiple meter installations.</li>
                            <li>Tenants have 24/7 access via retail, online, banking, or mobile apps.</li>
                            <li>1st Choice handles all tenant vending inquiries via call centre and email.</li>
                        </ul>
                    </div>
                </section>

                {/* Products Section */}
                <section className="mirror-section" id="products-section">
                    <div className="mirror-text small-text">
                        <h2><FaBolt /> Our Products</h2>
                        <div className="product-grid">
                            {products.map((product, idx) => (
                                <div className="product-card" key={idx}>
                                    <div className="meter-box">
                                        <h3>{product.meterNo}</h3>
                                    </div>
                                    <h3>{product.name}</h3>
                                    <p className="product-type">{product.type}</p>
                                    <ul>
                                        {product.features.map((feat, i) => (
                                            <li key={i}><FaCheckCircle style={{ color: "#00c3ff", marginRight: "5px" }} /> {feat}</li>
                                        ))}
                                    </ul>
                                    <button className="buy-button shimmer" onClick={() => goToMailSection(product.name)}><FaBolt /> Buy Now</button>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* How to Buy Section */}
                <section className="mirror-section" id="how-to-buy">
                    <div className="mirror-text small-text">
                        <h2><FaBolt /> How to Buy</h2>
                        <p>If your meter is not registered for 3rd party vending you will not be able to purchase through this method. TOKEN, SCRATCH CARD, and other LANDLORD MANAGED clients need to contact their landlord or property manager to purchase tokens.</p>
                        <p>If you have registered your devices with the 1st Choice Prepaid Managed service, your tenants can purchase power practically anywhere and at any time. Tenants can purchase via:</p>
                        <ul>
                            <li>EASYPAY</li>
                            <li>Pick n Pay, Checkers, Shoprite, Boxer stores</li>
                            <li>Most ATMs</li>
                            <li>Internet banking</li>
                            <li>www.easypay.co.za, unipin</li>
                            <li>Spar stores</li>
                            <li>Selected BP and Engen</li>
                            <li>www.myprepaid.co.za</li>
                        </ul>
                        <p>All transactions are securely hosted by 1st Choice Prepaid. Funds collected are automatically transferred to your nominated bank account monthly, along with a comprehensive, site-specific vending report including summary, meter consumption, and fee breakdown.</p>
                    </div>
                </section>

                {/* Smart Building 3D Section */}
                <section className="mirror-section" id="smart-building">
                    <div className="mirror-text">
                        <h2><FaBolt /> Smart Building Demo</h2>
                        <div className="building-scene">
                            <div className="building">
                                <div className="window"></div>
                                <div className="window"></div>
                                <div className="window"></div>
                            </div>
                            <div className="light-bulb">
                                <div className="filament"></div>
                            </div>
                            <div className="water-tank"></div>
                        </div>
                    </div>
                </section>

                {/* Mail Section */}
                <section className={`mirror-section ${shake ? "shake" : ""}`} id="mail-section">
                    <div className="mirror-text small-text">
                        <h2><FaEnvelope /> Contact / Purchase</h2>
                        <p>Fill in the details below and click "Send Email":</p>
                        <div className="mail-form">
                            <input type="text" name="name" placeholder="Your Name" value={mailForm.name} onChange={handleChange} className={errors.name ? "error-input" : ""}/>
                            {errors.name && <small className="error-text">{errors.name}</small>}
                            <input type="email" name="email" placeholder="Your Email" value={mailForm.email} onChange={handleChange} className={errors.email ? "error-input" : ""}/>
                            {errors.email && <small className="error-text">{errors.email}</small>}
                            <input type="text" name="product" placeholder="Product" value={mailForm.product} onChange={handleChange} className={errors.product ? "error-input" : ""}/>
                            {errors.product && <small className="error-text">{errors.product}</small>}
                            <textarea name="message" placeholder="Message" rows={5} value={mailForm.message} onChange={handleChange}></textarea>
                            <button className="buy-button shimmer" onClick={handleSend}><FaEnvelope /> Send Email</button>
                        </div>
                        {showSuccess && <div className="success-notification">✅ Email window opened successfully!</div>}
                    </div>
                </section>
            </main>

            <footer className="footer">
                <p><FaPhone /> +123 456 7890 | <FaEnvelope /> sales@1stchoiceprepaid.co.za | <FaHome /> Not available</p>
                <p>© 2025 1st Choice Prepaid. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;
