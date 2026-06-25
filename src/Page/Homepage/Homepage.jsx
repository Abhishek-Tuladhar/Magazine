import React from 'react'
import Header from "../../Components/Header/Header.jsx"
import MagCover from "../../assets/Images/MagCover.png"
import FashionCover from "../../assets/Images/FashionCover.png"
import Magazine from "../../assets/docs/Fashion_Magazine.pdf"

const MAGAZINE_LINK =
    "https://magazine.laevolution.com/digital/la-evolution-issue-3"

const featuredArticles = [
    {
        tag: 'Cover Story',
        title: 'Seeds of Innovation: How AgriTech Is Rebuilding the Food Chain',
        excerpt:
            'From precision irrigation to AI crop diagnostics, meet the startups making farming smarter and more resilient across South Asia.',
        page: 'p. 2–3',
        author: 'Maya Sharma',
    },
    {
        tag: 'Technology',
        title: 'Drones Over the Delta: Remote Sensing in Rice Cultivation',
        excerpt:
            'How multispectral imaging is helping farmers detect crop stress weeks before it becomes visible to the naked eye.',
        page: 'p. 4–5',
        author: 'James Chen',
    },
    {
        tag: 'Interview',
        title:
            "Building B2B Trust in Agriculture: A Conversation with Farmntrade's Founders",
        excerpt:
            'The challenges of digitizing a fragmented supply chain — and why relationships still matter most.',
        page: 'p. 6–7',
        author: 'Priya Patel',
    },
]

const sidebarArticles = [
    {
        tag: 'Sustainability',
        title: 'Soil Carbon Markets: The Next Frontier for Smallholder Income',
        page: 'p. 8',
        author: 'Dr. Robert Kim',
    },
    {
        tag: 'Policy',
        title: 'New Export Regulations and What They Mean for Agri-Exporters',
        page: 'p. 9',
        author: 'Sarah Johnson',
    },
    {
        tag: 'Data',
        title: 'Commodity Prices This Quarter: A Visual Breakdown',
        page: 'p. 10',
        author: 'Data Desk',
    },
]

function Homepage() {
    return (
        <>
            <Header />

            {/* ── HERO SECTION ── */}
            <section className="border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-8 py-12">

                    {/* Magazine masthead style header */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 pb-4 border-b border-gray-200">
                        <span className="text-[10px] uppercase tracking-[.2em] font-light text-gray-400">
                            Quarterly Journal
                        </span>
                        <div className="flex items-center gap-6">
                            <span className="text-[10px] uppercase tracking-[.2em] font-light text-gray-400">
                                Issue 01
                            </span>
                            <span className="w-px h-4 bg-gray-300" />
                            <span className="text-[10px] uppercase tracking-[.2em] font-light text-gray-400">
                                Q2 2026
                            </span>
                        </div>
                        <a
                            href={Magazine}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] uppercase tracking-[.2em] font-light text-gray-400 hover:text-gray-900 transition-colors"
                        >
                            Published by Farmntrade
                        </a>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">

                        {/* LEFT — Editorial content */}
                        <div className="lg:col-span-3 lg:border-r border-gray-200 lg:pr-12">

                            <div className="mb-2">
                                <span className="text-[10px] uppercase tracking-[.25em] font-medium text-gray-400">
                                    Featured Issue
                                </span>
                                <div className="w-12 h-px bg-gray-300 mt-2" />
                            </div>

                            <h1 className="font-serif text-5xl lg:text-6xl xl:text-7xl font-light leading-[1.1] text-gray-900 mt-6 mb-5 tracking-tight">
                                Seeds of Innovation
                            </h1>
                            <h2 className="font-serif text-2xl lg:text-3xl font-light text-gray-600 mb-6 leading-snug">
                                The Agri-Tech Revolution Reshaping How the World Eats
                            </h2>

                            <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                                <span className="font-serif italic">By Maya Sharma</span>
                                <span className="w-px h-4 bg-gray-300" />
                                <span className="text-xs uppercase tracking-widest">Cover Story</span>
                            </div>

                            <p className="text-gray-600 text-base leading-relaxed max-w-xl mb-8 font-light">
                                In our inaugural issue, we explore the convergence of precision agriculture,
                                B2B commerce, and sustainability — and meet the visionaries building
                                tomorrow's food systems.
                            </p>

                            <div className="flex flex-wrap items-center gap-4">
                                <a
                                    href={Magazine}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-3 bg-gray-900 text-white text-sm font-medium px-8 py-3.5 uppercase tracking-widest hover:bg-gray-700 transition-colors"
                                >
                                    <span>Read Full Issue</span>
                                    <span className="text-lg">→</span>
                                </a>
                                <span className="text-[10px] uppercase tracking-[.2em] text-gray-400">
                                    Digital Edition
                                </span>
                            </div>

                            {/* FEATURED TEASERS — more editorial */}
                            <div className="mt-10 pt-8 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {featuredArticles.slice(1).map((a, i) => (
                                    <a
                                        key={i}
                                        href={MAGAZINE_LINK}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group"
                                    >
                                        <span className="text-[9px] uppercase tracking-[.2em] text-gray-400 font-medium">
                                            {a.tag}
                                        </span>
                                        <h4 className="font-serif text-lg font-medium mt-1.5 group-hover:text-gray-600 transition-colors leading-snug">
                                            {a.title}
                                        </h4>
                                        <p className="text-gray-500 text-sm mt-1.5 line-clamp-2 font-light leading-relaxed">
                                            {a.excerpt}
                                        </p>
                                        <span className="text-[9px] uppercase tracking-[.2em] text-gray-400 mt-2 inline-block">
                                            By {a.author}
                                        </span>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* RIGHT — Magazine cover card — more editorial */}
                        <div className="lg:col-span-2">
                            <div className="sticky top-8">
                                <a
                                    href={Magazine}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group block shadow-2xl hover:shadow-3xl transition-shadow duration-500"
                                    aria-label="Read Kathmandu Times Issue 01"
                                >
                                    {/* Cover image with elegant hover */}
                                    <div className="relative w-full aspect-[3/4] overflow-hidden">
                                        <img
                                            src={FashionCover}
                                            alt="Kathmandu Times Issue 01 cover"
                                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                        />

                                        {/* Issue badge — top right refined */}
                                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5">
                                            <span className="text-[8px] font-medium tracking-[.2em] uppercase text-gray-900">
                                                Issue 01
                                            </span>
                                        </div>

                                        {/* Title overlay — elegant */}
                                        <div
                                            className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-12"
                                            style={{ background: 'linear-gradient(to top, rgba(0,0,0,.7) 0%, transparent 100%)' }}
                                        >
                                            <p className="font-serif text-xl font-light text-white tracking-wide">
                                                Kathmandu <span className="font-medium">Times</span>
                                            </p>
                                            <p className="text-[8px] uppercase tracking-[.2em] text-white/70 mt-1 font-light">
                                                The AgriTech Quarterly
                                            </p>
                                        </div>
                                    </div>

                                    {/* Meta strip — refined */}
                                    <div className="flex items-center justify-between px-5 py-4 bg-white border-t border-gray-200">
                                        <div>
                                            <p className="text-[8px] uppercase tracking-[.2em] text-gray-400 font-medium">
                                                Quarterly Journal
                                            </p>
                                            <p className="text-[10px] font-medium text-gray-900 tracking-wide mt-0.5">
                                                Spring 2026
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-2 text-[8px] uppercase tracking-[.2em] text-gray-900 font-medium">
                                            <span>Explore</span>
                                            <span className="text-lg group-hover:translate-x-1 transition-transform">→</span>
                                        </div>
                                    </div>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── FEATURED SECTION — More editorial ── */}
            <section id="featured" className="border-b border-gray-200 bg-white">
                <div className="max-w-7xl mx-auto px-8 py-16">

                    <div className="flex items-center gap-4 mb-10">
                        <h2 className="font-serif text-3xl font-light tracking-tight">
                            In This Issue
                        </h2>
                        <div className="flex-1 h-px bg-gray-200" />
                        <span className="text-[9px] uppercase tracking-[.2em] text-gray-400 font-medium">
                            Curated Contents
                        </span>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">

                        <a
                            href={Magazine}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block relative"
                        >
                            <div className="relative overflow-hidden rounded-sm">
                                <img
                                    src={MagCover}
                                    alt="Kathmandu Times"
                                    className="w-full transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
                            </div>
                            <div className="mt-4 flex items-center gap-3">
                                <span className="text-[9px] uppercase tracking-[.2em] text-gray-400 font-medium">
                                    Cover
                                </span>
                                <span className="flex-1 h-px bg-gray-200" />
                                <span className="text-[9px] uppercase tracking-[.2em] text-gray-400 font-medium group-hover:text-gray-900 transition-colors">
                                    View Digital Edition →
                                </span>
                            </div>
                        </a>

                        <div>
                            <div className="mb-2">
                                <span className="text-[9px] uppercase tracking-[.2em] text-gray-400 font-medium">
                                    Issue 01 · Q2 2026
                                </span>
                                <div className="w-12 h-px bg-gray-300 mt-2" />
                            </div>

                            <a
                                href={MAGAZINE_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block group"
                            >
                                <h3 className="font-serif text-5xl lg:text-6xl font-light leading-[1.1] tracking-tight hover:text-gray-600 transition-colors">
                                    Kathmandu <span className="font-medium">Times</span>
                                </h3>
                            </a>

                            <p className="text-gray-600 leading-relaxed mt-6 mb-8 font-light max-w-lg">
                                Exploring the future of agriculture, AgriTech innovations,
                                sustainability, market trends, and expert insights shaping
                                the global food ecosystem.
                            </p>

                            <div className="flex flex-wrap items-center gap-4">
                                <a
                                    href={MAGAZINE_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 bg-black text-white px-8 py-3.5 text-sm font-medium tracking-widest uppercase hover:bg-gray-800 transition-colors"
                                >
                                    <span>Read Online</span>
                                    <span className="text-lg">→</span>
                                </a>
                                <a
                                    href={Magazine}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-light text-gray-500 hover:text-gray-900 transition-colors border-b border-gray-300 hover:border-gray-900"
                                >
                                    Download PDF
                                </a>
                            </div>
                        </div>

                    </div>

                    {/* Article grid — more editorial */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

                        {/* MAIN ARTICLES */}
                        <div className="lg:col-span-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {featuredArticles.map((a, i) => (
                                    <a
                                        key={i}
                                        href={MAGAZINE_LINK}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`group ${i === 0 ? 'md:col-span-2' : ''}`}
                                    >
                                        <div className="flex flex-col">
                                            <span className="text-[9px] uppercase tracking-[.2em] text-gray-400 font-medium">
                                                {a.tag}
                                            </span>
                                            <h3 className={`font-serif font-light mt-1.5 group-hover:text-gray-600 transition-colors leading-snug tracking-tight ${i === 0 ? 'text-3xl' : 'text-xl'}`}>
                                                {a.title}
                                            </h3>
                                            <p className="text-gray-500 text-sm mt-2 line-clamp-2 font-light leading-relaxed">
                                                {a.excerpt}
                                            </p>
                                            <div className="flex items-center gap-3 mt-3">
                                                <span className="text-[8px] uppercase tracking-[.2em] text-gray-400">
                                                    By {a.author}
                                                </span>
                                                <span className="w-px h-3 bg-gray-300" />
                                                <span className="text-[8px] uppercase tracking-[.2em] text-gray-400">
                                                    {a.page}
                                                </span>
                                            </div>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* SIDEBAR — more refined */}
                        <div className="lg:border-l border-gray-200 lg:pl-8">
                            <div className="mb-4">
                                <span className="text-[9px] uppercase tracking-[.2em] text-gray-400 font-medium">
                                    Also Inside
                                </span>
                                <div className="w-8 h-px bg-gray-300 mt-2" />
                            </div>
                            <div className="flex flex-col gap-6">
                                {sidebarArticles.map((a, i) => (
                                    <a
                                        key={i}
                                        href={MAGAZINE_LINK}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group"
                                    >
                                        <span className="text-[8px] uppercase tracking-[.2em] text-gray-400 font-medium">
                                            {a.tag}
                                        </span>
                                        <h4 className="font-serif text-base font-light mt-0.5 group-hover:text-gray-600 transition-colors leading-snug">
                                            {a.title}
                                        </h4>
                                        <div className="flex items-center gap-3 mt-1.5">
                                            <span className="text-[8px] uppercase tracking-[.2em] text-gray-400">
                                                By {a.author}
                                            </span>
                                            <span className="w-px h-3 bg-gray-300" />
                                            <span className="text-[8px] uppercase tracking-[.2em] text-gray-400">
                                                {a.page}
                                            </span>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── ABOUT MAGAZINE SECTION — editorial tone ── */}
            <section className="border-b border-gray-200 bg-gray-50">
                <div className="max-w-7xl mx-auto px-8 py-20">
                    <div className="max-w-4xl mx-auto text-center">
                        <span className="text-[9px] uppercase tracking-[.25em] font-medium text-gray-400">
                            About the Publication
                        </span>
                        <h2 className="font-serif text-5xl lg:text-6xl font-light mt-6 mb-8 tracking-tight leading-[1.1]">
                            Cultivating Knowledge,<br />
                            <span className="font-medium text-gray-800">Growing Together</span>
                        </h2>
                        <div className="w-16 h-px bg-gray-400 mx-auto mb-8" />
                        <p className="text-gray-600 text-lg leading-relaxed mb-6 font-light max-w-2xl mx-auto">
                            <span className="font-medium text-gray-900">Kathmandu Times</span> is the official quarterly publication
                            of <span className="font-medium text-gray-900">Farmntrade</span> — a B2B platform connecting farmers,
                            agri-processors, and buyers across South Asia.
                        </p>
                        <p className="text-gray-500 text-base leading-relaxed mb-10 font-light max-w-2xl mx-auto">
                            Each issue explores the intersection of agriculture, technology, and sustainable commerce,
                            featuring in-depth interviews, market analysis, and stories from the frontlines of the
                            AgriTech revolution.
                        </p>
                        <div className="flex flex-wrap justify-center gap-8 text-xs">
                            <div className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                                <span className="text-gray-500 tracking-wide">Quarterly since 2026</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                                <span className="text-gray-500 tracking-wide">Digital &amp; Print</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                                <span className="text-gray-500 tracking-wide">Free to read</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FOOTER SECTION — refined ── */}
            <footer className="bg-gray-900 text-gray-400">
                <div className="max-w-7xl mx-auto px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

                        {/* Brand — editorial */}
                        <div className="md:col-span-2">
                            <h3 className="font-serif text-3xl font-light text-white mb-3 tracking-tight">
                                Kathmandu <span className="font-medium">Times</span>
                            </h3>
                            <p className="text-sm font-light text-gray-500 max-w-sm leading-relaxed">
                                The quarterly publication exploring the future of agriculture,
                                AgriTech innovation, and sustainable food systems.
                            </p>
                            <p className="text-xs text-gray-600 mt-6">
                                &copy; {new Date().getFullYear()} Farmntrade. All rights reserved.
                            </p>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-[9px] uppercase tracking-[.25em] font-medium text-white mb-4">
                                Magazine
                            </h4>
                            <ul className="space-y-3 text-sm font-light">
                                <li>
                                    <a href={MAGAZINE_LINK} target="_blank" rel="noopener noreferrer"
                                        className="hover:text-white transition-colors">
                                        Current Issue
                                    </a>
                                </li>
                                <li>
                                    <a href={Magazine} target="_blank" rel="noopener noreferrer"
                                        className="hover:text-white transition-colors">
                                        Download PDF
                                    </a>
                                </li>
                                <li>
                                    <a href="#featured" className="hover:text-white transition-colors">
                                        Featured Articles
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        Archive
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Company */}
                        <div>
                            <h4 className="text-[9px] uppercase tracking-[.25em] font-medium text-white mb-4">
                                Farmntrade
                            </h4>
                            <ul className="space-y-3 text-sm font-light">
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        About Us
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        Contact
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        Subscribe
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="hover:text-white transition-colors">
                                        Contributors
                                    </a>
                                </li>
                            </ul>
                        </div>

                    </div>

                    {/* Bottom bar — minimal */}
                    <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[9px] uppercase tracking-[.2em] text-gray-600 font-light">
                        <span>Published by Farmntrade · B2B AgriCommerce Platform</span>
                        <div className="flex gap-8">
                            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
                            <a href="#" className="hover:text-white transition-colors">Accessibility</a>
                        </div>
                    </div>
                </div>
            </footer>

        </>
    )
}

export default Homepage