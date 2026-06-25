import React from 'react'
import Header from "../../Components/Header/Header.jsx"
import MagCover from "../../assets/Images/MagCover.png"

const MAGAZINE_LINK =
    "https://magazine.laevolution.com/digital/la-evolution-issue-3"

const featuredArticles = [
    {
        tag: 'Cover Story',
        title: 'Seeds of Innovation: How AgriTech Is Rebuilding the Food Chain',
        excerpt:
            'From precision irrigation to AI crop diagnostics, meet the startups making farming smarter and more resilient across South Asia.',
        page: 'p. 2–3',
    },
    {
        tag: 'Technology',
        title: 'Drones Over the Delta: Remote Sensing in Rice Cultivation',
        excerpt:
            'How multispectral imaging is helping farmers detect crop stress weeks before it becomes visible to the naked eye.',
        page: 'p. 4–5',
    },
    {
        tag: 'Interview',
        title:
            "Building B2B Trust in Agriculture: A Conversation with Farmntrade's Founders",
        excerpt:
            'The challenges of digitizing a fragmented supply chain — and why relationships still matter most.',
        page: 'p. 6–7',
    },
]

const sidebarArticles = [
    {
        tag: 'Sustainability',
        title: 'Soil Carbon Markets: The Next Frontier for Smallholder Income',
        page: 'p. 8',
    },
    {
        tag: 'Policy',
        title: 'New Export Regulations and What They Mean for Agri-Exporters',
        page: 'p. 9',
    },
    {
        tag: 'Data',
        title: 'Commodity Prices This Quarter: A Visual Breakdown',
        page: 'p. 10',
    },
]

function Homepage() {
    return (
        <>
            <Header />

            {/* ── HERO SECTION ── */}
            <section className="border-b border-gray-300">
                <div className="max-w-6xl mx-auto px-6 py-10">

                    <div className="flex items-center gap-3 mb-6">
                        <span className="text-xs uppercase tracking-widest font-semibold text-gray-500">
                            Harvest Magazine · Issue 01 · Q2 2026
                        </span>
                        <span className="flex-1 h-px bg-gray-300" />
                        <span className="text-xs uppercase tracking-widest text-gray-400">
                            Magazine Quarterly by Farmntrade
                        </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">

                        {/* LEFT */}
                        <div className="lg:col-span-2 border-r border-gray-200 pr-0 lg:pr-10">

                            <p className="text-xs uppercase tracking-widest text-gray-500 mb-3 font-semibold">
                                Featured Issue
                            </p>

                            <h2 className="font-serif text-4xl lg:text-5xl font-bold leading-tight text-gray-900 mb-5">
                                Seeds of Innovation: The Agri-Tech Revolution Reshaping How the World Eats
                            </h2>

                            <p className="text-gray-600 text-base leading-relaxed mb-6 max-w-xl">
                                In our inaugural issue, we explore the convergence of precision agriculture,
                                B2B commerce, and sustainability.
                            </p>

                            {/* BUTTON FIXED */}
                            <a
                                href={MAGAZINE_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-gray-900 text-white text-sm font-semibold px-5 py-2.5 uppercase tracking-wide hover:bg-gray-700"
                            >
                                Read Full Issue
                            </a>

                            {/* FEATURED CARDS */}
                            <div className="mt-8 pt-6 border-t border-gray-200 grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {featuredArticles.slice(1).map((a, i) => (
                                    <a
                                        key={i}
                                        href={MAGAZINE_LINK}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group"
                                    >
                                        <span className="text-[10px] uppercase tracking-widest text-gray-400">
                                            {a.tag}
                                        </span>
                                        <h4 className="font-serif text-base font-bold mt-1 group-hover:underline">
                                            {a.title}
                                        </h4>
                                        <p className="text-gray-500 text-sm mt-1 line-clamp-2">
                                            {a.excerpt}
                                        </p>
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* RIGHT */}
                        <div className="flex flex-col items-center">

                            <a
                                href={MAGAZINE_LINK}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full max-w-[200px]"
                            >
                                <div className="relative w-full aspect-[3/4] shadow-lg overflow-hidden">
                                    <img
                                        src={MagCover}
                                        alt="Magazine Cover"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>
                            </a>

                        </div>

                    </div>
                </div>
            </section>

            {/* ── FEATURED SECTION ── */}
            <section id="featured" className="border-b border-gray-300">
                <div className="max-w-6xl mx-auto px-6 py-10">

                    <div className="flex items-center gap-3 mb-7">
                        <h2 className="font-serif text-xl font-bold uppercase tracking-wide">
                            In This Issue
                        </h2>
                        <span className="flex-1 h-px bg-gray-300" />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* MAIN */}
                        <div className="lg:col-span-2 flex flex-col divide-y divide-gray-200">

                            {featuredArticles.map((a, i) => (
                                <a
                                    key={i}
                                    href={MAGAZINE_LINK}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group py-5 first:pt-0 flex gap-5 items-start"
                                >
                                    <span className="font-mono text-xs text-gray-300 w-8 pt-1">
                                        {a.page}
                                    </span>
                                    <div>
                                        <span className="text-[10px] uppercase text-gray-400">
                                            {a.tag}
                                        </span>
                                        <h3 className="font-serif text-xl font-bold mt-1 group-hover:underline">
                                            {a.title}
                                        </h3>
                                        <p className="text-gray-500 text-sm mt-2">
                                            {a.excerpt}
                                        </p>
                                    </div>
                                </a>
                            ))}

                        </div>

                        {/* SIDEBAR */}
                        <div className="border-l border-gray-200 pl-6 lg:pl-8">

                            <p className="text-[10px] uppercase tracking-widest text-gray-400 mb-4">
                                Also Inside
                            </p>

                            <div className="flex flex-col gap-5">
                                {sidebarArticles.map((a, i) => (
                                    <a
                                        key={i}
                                        href={MAGAZINE_LINK}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex gap-3"
                                    >
                                        <span className="font-mono text-xs text-gray-300">
                                            {a.page}
                                        </span>
                                        <div>
                                            <span className="text-[10px] uppercase text-gray-400">
                                                {a.tag}
                                            </span>
                                            <h4 className="font-serif text-sm font-bold mt-0.5 group-hover:underline">
                                                {a.title}
                                            </h4>
                                        </div>
                                    </a>
                                ))}
                            </div>

                        </div>

                    </div>
                </div>
            </section>

        </>
    )
}

export default Homepage