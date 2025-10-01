import React, { useState } from 'react';

// --- Icon Definitions ---
// SVG for Logo (Chart/Performance)
const LogoIcon = () => (
    <svg className="w-6 h-6 mr-2 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
    </svg>
);

// SVG for Menu (Hamburger)
const MenuIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
    </svg>
);

// SVG for Close (X)
const CloseIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
    </svg>
);

// SVG for Data Insights
const DataIcon = () => (
    <svg className="w-5 h-5 mr-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0h6"></path>
    </svg>
);

// SVG for Process
const ProcessIcon = () => (
    <svg className="w-5 h-5 mr-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-4 8h.01M5 11h2l3 5l3-5h4l2 5H5a2 2 0 01-2-2v-5a2 2 0 012-2h14a2 2 0 012 2v5a2 2 0 01-2 2h-4m-7-2l-3 5-3-5"></path>
    </svg>
);

// SVG for Academy/Learning
const AcademyIcon = () => (
    <svg className="w-5 h-5 mr-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422M12 14l-6.16-3.422M12 14v8"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12v4a1 1 0 01-1 1H4a1 1 0 01-1-1v-4"></path>
    </svg>
);

// SVG for Contact
const ContactIcon = () => (
    <svg className="w-5 h-5 mr-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.84 5.234A3 3 0 0015.16 13.234L23 8M3 8h18"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z"></path>
    </svg>
);


// --- Main Component ---
const App: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('platform');

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setActiveSection(id);
        }
        setIsMenuOpen(false);
    };

    const navItems = [
        { id: 'platform', label: 'Platform' },
        { id: 'services', label: 'Services' },
        { id: 'process', label: 'Process' },
        { id: 'insights', label: 'Insights' },
        { id: 'customers', label: 'Customers' }, 
        { id: 'academy', label: 'Academy' },
        { id: 'contact', label: 'Contact' },
    ];

    const serviceData = [
        { title: 'Core Web Vitals Optimization', description: 'Technical analysis and code-level fixes for max Lighthouse scores and speed.' },
        { title: 'AI-Driven Content Strategy', description: 'Leveraging Gemini to generate high-performing, targeted content that scales.' },
        { title: 'Conversion Rate Engineering (CRE)', description: 'Data-backed A/B testing and UI/UX optimization for superior funnel performance.' },
        { title: 'Privacy-First Analytics Setup', description: 'Migrating to server-side tracking for reliable, compliant, and accurate data capture.' },
    ];

    const courseData = [
        { name: "Web Development Mastery (React/TS)", focus: "Build performant, modern SPAs with a focus on speed and optimization." },
        { name: "Certified Optimization Strategy", focus: "Master data analysis, funnel design, and technical SEO for maximum ROI." },
        { name: "Technical Video Editing for Social", focus: "Produce high-retention, low-latency video assets optimized for all major platforms." },
    ];
    
    // Placeholder Data for Customer Logos
    const customerLogos = [
        { name: "Apex Labs", color: "text-indigo-500" },
        { name: "Velocity Ventures", color: "text-green-500" },
        { name: "Quantum SaaS", color: "text-red-500" },
        { name: "Global Metrics", color: "text-yellow-500" },
        { name: "Innovate B2B", color: "text-purple-500" },
        { name: "Streamline Tech", color: "text-teal-500" },
    ];


    const renderIcon = (id: string) => {
        switch (id) {
            case 'insights': return <DataIcon />;
            case 'process': return <ProcessIcon />;
            case 'academy': return <AcademyIcon />;
            case 'contact': return <ContactIcon />;
            default: return null;
        }
    };

    // Placeholder Logo Component
    const CustomerLogo = ({ name, color }: { name: string, color: string }) => (
        <div className="flex items-center justify-center h-16 w-full opacity-60 hover:opacity-100 transition duration-300 transform hover:scale-105">
            <span className={`text-2xl font-black ${color} tracking-widest`}>{name.split(' ')[0]}</span>
            <span className={`text-sm font-light text-gray-400 ml-1`}>{name.split(' ')[1]}</span>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#0d0d10] text-gray-200 font-sans">
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap');
                    .gradient-text {
                        background-clip: text;
                        -webkit-background-clip: text;
                        color: transparent;
                        background-image: linear-gradient(90deg, #8b5cf6, #3b82f6);
                    }
                    .section-line {
                        height: 2px;
                        width: 80px;
                        background: linear-gradient(90deg, #4f46e5, transparent);
                    }
                    .card-glow {
                        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1), 0 0 20px rgba(79, 70, 229, 0.2);
                        transition: all 0.3s ease;
                    }
                    .card-glow:hover {
                        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1), 0 0 30px rgba(99, 102, 241, 0.4);
                        transform: translateY(-2px);
                    }
                `}
            </style>

            {/* Header / Navigation Bar */}
            <header className="sticky top-0 z-50 bg-[#0d0d10]/90 backdrop-blur-sm border-b border-gray-800 shadow-lg">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
                    {/* Logo and Brand Name */}
                    <a href="#platform" className="flex items-center text-xl font-extrabold text-white tracking-tight">
                        <LogoIcon />
                        SocialGradeup
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex space-x-4 lg:space-x-6">
                        {navItems.map(item => (
                            <a
                                key={item.id}
                                href={`#${item.id}`}
                                onClick={() => scrollToSection(item.id)}
                                className={`text-sm font-medium transition duration-200 ease-in-out py-1 ${
                                    activeSection === item.id 
                                        ? 'text-indigo-400 border-b-2 border-indigo-400' 
                                        : 'text-gray-400 hover:text-indigo-300'
                                }`}
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <button 
                        className="md:hidden p-2 rounded-md text-gray-400 hover:bg-gray-800"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                    >
                        {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div id="mobile-menu" className="md:hidden bg-[#0d0d10] border-t border-gray-800">
                        <div className="px-2 pt-2 pb-3 space-y-1">
                            {navItems.map(item => (
                                <a
                                    key={item.id}
                                    href={`#${item.id}`}
                                    onClick={() => scrollToSection(item.id)}
                                    className={`block px-3 py-2 rounded-md text-base font-medium ${
                                        activeSection === item.id 
                                            ? 'bg-indigo-900 text-indigo-300' 
                                            : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                                    }`}
                                >
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </header>

            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-32">
                
                {/* --- 1. Platform (Hero Section) --- */}
                <section id="platform" className="pt-16 pb-24 text-center">
                    <p className="text-sm font-semibold text-indigo-400 uppercase tracking-widest mb-3">
                        PERFORMANCE. DATA. VELOCITY.
                    </p>
                    <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold mb-6 leading-tight">
                        <span className="gradient-text">Hyper-Optimized</span> Digital Growth.
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
                        We engineer precision-driven strategies that convert speed into scale. Stop guessing, start measuring.
                    </p>
                    
                    <div className="flex justify-center space-x-6">
                        <button className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-500 transition duration-300 transform hover:scale-[1.02] active:scale-95">
                            Start Optimization
                        </button>
                        <button className="px-8 py-3 bg-gray-800 text-gray-300 font-bold rounded-xl border border-gray-700 hover:border-indigo-400 transition duration-300 transform hover:scale-[1.02] active:scale-95">
                            View Our Tech Stack
                        </button>
                    </div>

                    {/* Data Points Grid */}
                    <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
                        <div className="p-4 rounded-xl">
                            <p className="text-5xl font-extrabold gradient-text">99%</p>
                            <p className="text-gray-400 mt-1">Lighthouse Score Avg.</p>
                        </div>
                        <div className="p-4 rounded-xl">
                            <p className="text-5xl font-extrabold gradient-text">4.1x</p>
                            <p className="text-gray-400 mt-1">Avg. ROAS Increase</p>
                        </div>
                        <div className="p-4 rounded-xl">
                            <p className="text-5xl font-extrabold gradient-text">2ms</p>
                            <p className="text-gray-400 mt-1">Global Latency</p>
                        </div>
                        <div className="p-4 rounded-xl">
                            <p className="text-5xl font-extrabold gradient-text">60+</p>
                            <p className="text-gray-400 mt-1">Projects Launched</p>
                        </div>
                    </div>
                </section>

                {/* --- 2. Services --- */}
                <section id="services">
                    <div className="flex flex-col items-center text-center mb-16">
                        <h2 className="text-4xl font-extrabold mb-3">The Performance Stack</h2>
                        <div className="section-line mb-4"></div>
                        <p className="text-lg text-gray-400 max-w-3xl">
                            Our services are built on the principle of efficiency. We treat digital marketing as a technical engineering challenge.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {serviceData.map((service, index) => (
                            <div key={index} className="bg-gray-900 p-8 rounded-2xl card-glow border border-gray-800">
                                <span className="text-indigo-400 text-2xl mb-4 block">{'#' + (index + 1)}</span>
                                <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
                                <p className="text-gray-400 text-sm">{service.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* --- 3. Process --- */}
                <section id="process">
                    <div className="flex flex-col items-center text-center mb-16">
                        <h2 className="text-4xl font-extrabold mb-3">The 4D Optimization Cycle</h2>
                        <div className="section-line mb-4"></div>
                        <p className="text-lg text-gray-400 max-w-3xl">
                            Our iterative process ensures continuous improvement and measurable results, moving from hypothesis to proven scale.
                        </p>
                    </div>

                    <div className="relative flex flex-col items-center">
                        {/* Process Line (Hidden on mobile, stylized on desktop) */}
                        <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-800 hidden md:block"></div>
                        
                        <div className="grid md:grid-cols-4 gap-12 w-full">
                            {['Diagnose', 'Design', 'Deploy', 'Determine'].map((step, index) => (
                                <div key={index} className="flex flex-col items-center text-center relative z-10">
                                    <div className="w-16 h-16 flex items-center justify-center bg-indigo-600 rounded-full border-4 border-[#0d0d10] mb-4 text-white text-2xl font-bold shadow-xl">
                                        {index + 1}
                                    </div>
                                    <h3 className="text-xl font-bold mb-2 text-white">{step}</h3>
                                    <p className="text-gray-400 text-sm max-w-[200px]">
                                        {step === 'Diagnose' && 'Technical audits and data ingestion validation to establish a baseline.'}
                                        {step === 'Design' && 'Creating hypothesis-driven strategies and building testable assets.'}
                                        {step === 'Deploy' && 'Implementing solutions via server-side or front-end injection for rapid testing.'}
                                        {step === 'Determine' && 'Analyzing test results and integrating permanent, high-impact changes.'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* --- 4. Insights (Data Visualization Placeholder) --- */}
                <section id="insights">
                    <div className="flex flex-col items-center text-center mb-16">
                        <h2 className="text-4xl font-extrabold mb-3">Live Performance Insights</h2>
                        <div className="section-line mb-4"></div>
                        <p className="text-lg text-gray-400 max-w-3xl">
                            We believe in full transparency. Explore key metrics showing the average uplift achieved across our client portfolio.
                        </p>
                    </div>

                    {/* Chart Placeholder Container */}
                    <div className="bg-gray-900 p-8 rounded-2xl border border-gray-800 h-96 flex items-center justify-center">
                        <p className="text-gray-500 text-xl flex items-center">
                            <DataIcon /> Interactive Chart Visualization Placeholder (Chart.js / Plotly.js)
                        </p>
                    </div>
                </section>

                {/* --- 5. Trusted By (New Customers Section) --- */}
                <section id="customers" className="bg-gray-950/50 py-16 rounded-2xl border border-gray-800">
                    <div className="flex flex-col items-center text-center mb-12">
                        <h2 className="text-4xl font-extrabold mb-3">Trusted By The Best</h2>
                        <div className="section-line mb-4"></div>
                        <p className="text-lg text-gray-400 max-w-3xl">
                            Our performance engineering methodologies are validated by high-growth SaaS, E-commerce, and B2B leaders.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 px-4">
                        {customerLogos.map((logo, index) => (
                            <CustomerLogo key={index} name={logo.name} color={logo.color} />
                        ))}
                    </div>
                </section>


                {/* --- 6. Academy (Courses & Internships) --- */}
                <section id="academy">
                    <div className="flex flex-col items-center text-center mb-16">
                        <h2 className="text-4xl font-extrabold mb-3 flex items-center justify-center">
                           <AcademyIcon /> The SocialGradeup Academy
                        </h2>
                        <div className="section-line mb-4"></div>
                        <p className="text-lg text-gray-400 max-w-3xl">
                            Train with the experts. Our academy offers specialized courses and high-impact internships focused on performance and velocity.
                        </p>
                    </div>

                    {/* Courses Grid */}
                    <div className="mb-20">
                        <h3 className="text-3xl font-bold text-center mb-8 text-indigo-400">Certified Optimization Courses</h3>
                        <div className="grid md:grid-cols-3 gap-8">
                            {courseData.map((course, index) => (
                                <div key={`course-${index}`} className="bg-gray-800 p-6 rounded-xl border border-indigo-900 card-glow">
                                    <h4 className="text-xl font-bold text-white mb-2">{course.name}</h4>
                                    <p className="text-sm text-gray-400">{course.focus}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Internships Section */}
                    <div className="bg-gray-900 p-12 rounded-2xl border border-gray-700 text-center">
                        <h3 className="text-3xl font-bold text-white mb-4">High-Impact Internship Programs</h3>
                        <p className="text-lg text-gray-400 max-w-3xl mx-auto mb-8">
                            Join our team and work directly on client projects. We're seeking motivated talent in technical SEO, React development, and funnel analytics.
                        </p>
                        <button className="px-8 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-500 transition duration-300 transform hover:scale-105 active:scale-95">
                            Apply for Internship
                        </button>
                    </div>
                </section>

                {/* --- 7. Contact --- */}
                <section id="contact">
                    <div className="flex flex-col items-center text-center mb-16">
                        <h2 className="text-4xl font-extrabold mb-3 flex items-center justify-center">
                            <ContactIcon /> Start Your Optimization Journey
                        </h2>
                        <div className="section-line mb-4"></div>
                        <p className="text-lg text-gray-400 max-w-3xl">
                            Ready to move at the speed of data? Let's connect and discuss your hyper-optimization strategy.
                        </p>
                    </div>

                    <div className="max-w-xl mx-auto bg-gray-900 p-8 md:p-12 rounded-2xl border border-gray-800">
                        <form className="space-y-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">Full Name</label>
                                <input 
                                    type="text" 
                                    id="name" 
                                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" 
                                    placeholder="Your Name"
                                    required 
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">Work Email</label>
                                <input 
                                    type="email" 
                                    id="email" 
                                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" 
                                    placeholder="your.email@company.com"
                                    required 
                                />
                            </div>
                            <div>
                                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1">Project Summary</label>
                                <textarea 
                                    id="message" 
                                    rows={4} 
                                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" 
                                    placeholder="Briefly describe your business goals and current pain points..."
                                    required 
                                ></textarea>
                            </div>
                            <button 
                                type="submit" 
                                className="w-full px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-500 transition duration-300 transform hover:scale-[1.01] active:scale-95"
                            >
                                Send Optimization Request
                            </button>
                        </form>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-gray-900 border-t border-gray-800">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center">
                    <div className="flex items-center justify-center mb-4">
                        <LogoIcon />
                        <span className="text-lg font-extrabold text-white tracking-tight">SocialGradeup</span>
                    </div>
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} SocialGradeup. All rights reserved. | Engineering Hyper-Optimization.
                    </p>
                    <div className="flex justify-center space-x-6 mt-4">
                        <a href="#services" className="text-gray-500 hover:text-indigo-400 text-sm">Services</a>
                        <a href="#academy" className="text-gray-500 hover:text-indigo-400 text-sm">Academy</a>
                        <a href="#contact" className="text-gray-500 hover:text-indigo-400 text-sm">Get Started</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default App;
