import React, { useState } from 'react';

// --- API Constants and Helper Functions ---

// MANDATORY: The API key is left empty and will be supplied by the environment.
const apiKey = ""; 
const BASE_MODEL = "gemini-2.5-flash-preview-05-20";

// Utility to safely extract error messages from an unknown error type
const getErrorMessage = (error: unknown): string => {
    if (error instanceof Error) {
        return error.message;
    }
    // For non-Error objects (like strings or other objects thrown), convert to string
    return String(error);
};

// Utility for exponential backoff during API calls
const fetchWithRetry = async (url: string, options: RequestInit, retries = 3) => {
    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url, options);
            if (!response.ok) {
                // If response is not ok (e.g., 429 rate limit), throw error to trigger retry
                if (response.status === 429 && i < retries - 1) {
                    throw new Error("Rate limit exceeded, retrying...");
                }
                const errorBody = await response.json().catch(() => ({}));
                console.error("API Error:", errorBody);
                // Use response status text if no detailed error message is available
                throw new Error(`API call failed: ${response.status} - ${errorBody.error?.message || response.statusText}`);
            }
            return response;
        } catch (error: unknown) { // Use unknown for caught errors
            const errorMessage = getErrorMessage(error);
            console.warn(`Attempt ${i + 1} failed.`, errorMessage);
            if (i < retries - 1) {
                const delay = Math.pow(2, i) * 1000 + Math.random() * 1000;
                await new Promise(resolve => setTimeout(resolve, delay));
            } else {
                // Re-throw the error on final attempt
                throw error;
            }
        }
    }
    // Should be unreachable but satisfies TypeScript
    throw new Error("API call failed after all retries.");
};


// --- Icons (Existing and New) ---

const LogoImage = () => (
    <img 
        src="/sglogo.png" 
        alt="SocialGradeup Logo" 
        className="w-8 h-8 mr-2" 
    />
);

const MenuIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
    </svg>
);

const CloseIcon = () => (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
    </svg>
);

const DataIcon = () => (
    <svg className="w-5 h-5 mr-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0h6"></path>
    </svg>
);

const ProcessIcon = () => (
    <svg className="w-5 h-5 mr-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-4 8h.01M5 11h2l3 5l3-5h4l2 5H5a2 2 0 01-2-2v-5a2 2 0 012-2h14a2 2 0 012 2v5a2 2 0 01-2 2h-4m-7-2l-3 5-3-5"></path>
    </svg>
);

const AcademyIcon = () => (
    <svg className="w-5 h-5 mr-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422M12 14l-6.16-3.422M12 14v8"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12v4a1 1 0 01-1 1H4a1 1 0 01-1-1v-4"></path>
    </svg>
);

const ContactIcon = () => (
    <svg className="w-5 h-5 mr-3 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.84 5.234A3 3 0 0015.16 13.234L23 8M3 8h18"></path>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V7a1 1 0 011-1z"></path>
    </svg>
);

const SparkleIcon = () => (
    <svg className="w-5 h-5 ml-1 text-yellow-300" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 2a1 1 0 011 1v2a1 1 0 01-2 0V3a1 1 0 011-1zm4 11a1 1 0 01-.707 1.707l-2 2a1 1 0 01-1.414 0l-2-2A1 1 0 016 13h8zm0-8a1 1 0 011 1v2a1 1 0 11-2 0V6a1 1 0 011-1zM5 9a1 1 0 011-1h2a1 1 0 110 2H6a1 1 0 01-1-1zm10 0a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1zM4 11a1 1 0 01-1-1V9a1 1 0 012 0v1a1 1 0 01-1 1zM17 9a1 1 0 011-1h1a1 1 0 110 2h-1a1 1 0 01-1-1z"></path>
    </svg>
);

// --- Content Ideator Type Definition (for JSON structured output) ---
type ContentIdea = {
    blogTitle: string;
    targetKeyword: string;
    estimatedSearchVolume: number;
};

type GroundingSource = {
    uri: string;
    title: string;
}

// Type definition for the complex structure returned in the API's grounding metadata
type GeminiAttribution = {
    web?: {
        uri?: string;
        title?: string;
    };
};

// Type definition for the object after mapping, before filtering
type MappedAttribution = {
    uri: string | undefined;
    title: string | undefined;
};


// --- AI Power Tools Component (New Feature) ---

const AIPowerTools: React.FC = () => {
    // State for Grounded Insight Tool
    const [seoQuery, setSeoQuery] = useState('What are the key differences between CLS and INP?');
    const [seoResult, setSeoResult] = useState<{ text: string, sources: GroundingSource[] } | null>(null);
    const [seoLoading, setSeoLoading] = useState(false);
    const [seoError, setSeoError] = useState('');

    // State for Structured Content Tool
    const [businessDescription, setBusinessDescription] = useState('AI-powered CRM for small businesses');
    const [contentIdeas, setContentIdeas] = useState<ContentIdea[]>([]);
    const [contentLoading, setContentLoading] = useState(false);
    const [contentError, setContentError] = useState('');

    // 1. Grounded SEO Insight Function (Using Google Search Grounding)
    const fetchGroundedInsight = async () => {
        if (!seoQuery.trim()) {
            setSeoError('Please enter a technical SEO question.');
            return;
        }

        setSeoLoading(true);
        setSeoError('');
        setSeoResult(null);

        try {
            const systemPrompt = "You are a world-class technical SEO analyst from SocialGradeup. Provide a concise, highly accurate, and single-paragraph answer to the user's query. Base your answer ONLY on the provided search results and cite the sources used.";
            
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${BASE_MODEL}:generateContent?key=${apiKey}`;
            
            const payload = {
                contents: [{ parts: [{ text: `Technical SEO Query: ${seoQuery}` }] }],
                tools: [{ "google_search": {} }], // Enable Google Search Grounding
                systemInstruction: {
                    parts: [{ text: systemPrompt }]
                },
            };

            const response = await fetchWithRetry(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const result = await response.json();
            const candidate = result.candidates?.[0];

            if (candidate && candidate.content?.parts?.[0]?.text) {
                const text = candidate.content.parts[0].text;
                
                let sources: GroundingSource[] = [];
                const groundingMetadata = candidate.groundingMetadata;
                if (groundingMetadata && groundingMetadata.groundingAttributions) {
                    sources = groundingMetadata.groundingAttributions
                        .map((attribution: GeminiAttribution): MappedAttribution => ({ // Explicitly typed for TS7006 fix
                            uri: attribution.web?.uri,
                            title: attribution.web?.title,
                        }))
                        // Explicitly typed and used type guard for TS7006 fix
                        .filter((source: MappedAttribution): source is GroundingSource => source.uri !== undefined && source.title !== undefined);
                }
                setSeoResult({ text, sources });

            } else {
                setSeoError('Failed to generate insight. Check console for details.');
            }

        } catch (err: unknown) {
            setSeoError(getErrorMessage(err));
        } finally {
            setSeoLoading(false);
        }
    };

    // 2. Structured Content Ideator Function (Using JSON Schema Output)
    const fetchStructuredIdeas = async () => {
        if (!businessDescription.trim()) {
            setContentError('Please enter a business description.');
            return;
        }

        setContentLoading(true);
        setContentError('');
        setContentIdeas([]);

        try {
            const systemPrompt = "You are a content strategist specializing in high-velocity optimization. Your task is to generate 5 high-impact blog post ideas for the given business description. Ensure the titles are compelling and the target keywords are highly specific and relevant for high search intent.";

            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${BASE_MODEL}:generateContent?key=${apiKey}`;
            
            const payload = {
                contents: [{ parts: [{ text: `Business Description: ${businessDescription}` }] }],
                systemInstruction: {
                    parts: [{ text: systemPrompt }]
                },
                generationConfig: {
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: "ARRAY",
                        description: "A list of high-impact blog post ideas.",
                        items: {
                            type: "OBJECT",
                            properties: {
                                "blogTitle": { "type": "STRING", "description": "A compelling, optimized title for a blog post." },
                                "targetKeyword": { "type": "STRING", "description": "The primary, long-tail, high-intent target keyword." },
                                "estimatedSearchVolume": { "type": "INTEGER", "description": "A realistic estimated monthly search volume for the keyword (e.g., between 100 and 1000)." }
                            },
                            "propertyOrdering": ["blogTitle", "targetKeyword", "estimatedSearchVolume"]
                        }
                    }
                }
            };

            const response = await fetchWithRetry(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const result = await response.json();
            const jsonText = result?.candidates?.[0]?.content?.parts?.[0]?.text;

            if (jsonText) {
                const parsedJson = JSON.parse(jsonText);
                if (Array.isArray(parsedJson)) {
                    setContentIdeas(parsedJson as ContentIdea[]);
                } else {
                    setContentError('Received invalid structured data.');
                }
            } else {
                setContentError('Failed to generate structured content ideas.');
            }

        } catch (err: unknown) {
            setContentError(getErrorMessage(err));
        } finally {
            setContentLoading(false);
        }
    };

    return (
        <section id="ai-tools" className="mt-32">
            <div className="flex flex-col items-center text-center mb-16">
                <h2 className="text-4xl font-extrabold mb-3 flex items-center justify-center">
                    <SparkleIcon /> Try Our AI Power Tools
                </h2>
                <div className="section-line mb-4"></div>
                <p className="text-lg text-gray-400 max-w-3xl">
                    Experience the power of our Gemini-backed optimization engine. Get instant, data-driven insights and structured content strategy ideas.
                </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
                {/* Tool 1: Grounded SEO Insight */}
                <div className="bg-gray-900 p-8 rounded-2xl border border-indigo-900 card-glow h-full flex flex-col">
                    <h3 className="text-2xl font-bold mb-4 text-indigo-400">✨ Grounded SEO Insight</h3>
                    <p className="text-gray-400 mb-6 text-sm">
                        Ask a technical question and receive a concise, up-to-date answer grounded in Google Search results.
                    </p>

                    <input
                        type="text"
                        value={seoQuery}
                        onChange={(e) => setSeoQuery(e.target.value)}
                        placeholder="E.g., How does Core Web Vitals impact ranking?"
                        className="w-full px-4 py-3 mb-4 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
                    />

                    <button
                        onClick={fetchGroundedInsight}
                        disabled={seoLoading}
                        className="w-full px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-500 transition duration-300 transform hover:scale-[1.01] active:scale-95 disabled:bg-gray-700 disabled:cursor-not-allowed"
                    >
                        {seoLoading ? 'Analyzing Data...' : 'Get Grounded Insight'}
                    </button>

                    {/* Result Display */}
                    <div className="mt-6 flex-grow bg-gray-950 p-4 rounded-xl border border-gray-800 overflow-y-auto">
                        {seoError && <p className="text-red-400 text-sm">{seoError}</p>}
                        {seoLoading && <div className="text-gray-500 text-sm">Loading...</div>}
                        {seoResult && (
                            <>
                                <p className="text-gray-300 mb-3 text-sm leading-relaxed">{seoResult.text}</p>
                                {seoResult.sources.length > 0 && (
                                    <div className="mt-4 pt-2 border-t border-gray-800">
                                        <p className="text-xs font-semibold text-indigo-300 mb-1">Sources:</p>
                                        <ul className="space-y-1">
                                            {seoResult.sources.slice(0, 3).map((source, index) => (
                                                <li key={index} className="text-xs text-gray-500 truncate">
                                                    <a href={source.uri} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition">
                                                        {source.title}
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>

                {/* Tool 2: Structured Content Ideator */}
                <div className="bg-gray-900 p-8 rounded-2xl border border-indigo-900 card-glow h-full flex flex-col">
                    <h3 className="text-2xl font-bold mb-4 text-indigo-400">✨ Structured Content Ideator</h3>
                    <p className="text-gray-400 mb-6 text-sm">
                        Enter a business description and get 5 targeted blog post ideas in a structured, actionable format.
                    </p>

                    <input
                        type="text"
                        value={businessDescription}
                        onChange={(e) => setBusinessDescription(e.target.value)}
                        placeholder="E.g., High-end sustainable shoe brand for urban professionals"
                        className="w-full px-4 py-3 mb-4 bg-gray-800 border border-gray-700 rounded-lg text-white focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
                    />

                    <button
                        onClick={fetchStructuredIdeas}
                        disabled={contentLoading}
                        className="w-full px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-500 transition duration-300 transform hover:scale-[1.01] active:scale-95 disabled:bg-gray-700 disabled:cursor-not-allowed"
                    >
                        {contentLoading ? 'Generating Strategy...' : 'Generate Content Ideas'}
                    </button>

                    {/* Result Display */}
                    <div className="mt-6 flex-grow bg-gray-950 p-4 rounded-xl border border-gray-800 overflow-y-auto">
                        {contentError && <p className="text-red-400 text-sm">{contentError}</p>}
                        {contentLoading && <div className="text-gray-500 text-sm">Loading...</div>}
                        {contentIdeas.length > 0 && (
                            <table className="min-w-full text-left text-sm text-gray-400">
                                <thead className="text-xs uppercase text-indigo-300 border-b border-gray-700">
                                    <tr>
                                        <th scope="col" className="px-1 py-2 font-medium">Title</th>
                                        <th scope="col" className="px-1 py-2 font-medium">Keyword</th>
                                        <th scope="col" className="px-1 py-2 font-medium text-right">Vol.</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {contentIdeas.map((idea, index) => (
                                        <tr key={index} className="border-b border-gray-800 hover:bg-gray-800/50">
                                            <td className="px-1 py-3 font-semibold text-white/90">{idea.blogTitle}</td>
                                            <td className="px-1 py-3 italic">{idea.targetKeyword}</td>
                                            <td className="px-1 py-3 font-bold text-right text-indigo-300">{idea.estimatedSearchVolume}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};


// --- Main Component (Integration) ---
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
        { id: 'ai-tools', label: 'AI Tools' }, // New Nav Item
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

    // Placeholder Logo Component
    const CustomerLogo = ({ name, color }: { name: string, color: string }) => (
        <div className="flex items-center justify-center h-16 w-full opacity-60 hover:opacity-100 transition duration-300 transform hover:scale-105">
            <span className={`text-2xl font-black ${color} tracking-widest`}>{name.split(' ')[0]}</span>
            <span className={`text-sm font-light text-gray-400 ml-1`}>{name.split(' ')[1]}`</span>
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
                        <LogoImage />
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
                
                {/* --- 3. AI Power Tools (New Section) --- */}
                <AIPowerTools />

                {/* --- 4. Process --- */}
                <section id="process">
                    <div className="flex flex-col items-center text-center mb-16">
                        <h2 className="text-4xl font-extrabold mb-3 flex items-center justify-center">
                            <ProcessIcon /> The 4D Optimization Cycle
                        </h2>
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

                {/* --- 5. Insights (Data Visualization Placeholder) --- */}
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

                {/* --- 6. Trusted By (Customers Section) --- */}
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


                {/* --- 7. Academy (Courses & Internships) --- */}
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

                {/* --- 8. Contact --- */}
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
                        <LogoImage />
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
