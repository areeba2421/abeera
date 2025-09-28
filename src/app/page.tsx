"use client";

import { useEffect, useState } from "react";

type Article = {
  id: string;
  title: string;
  category: string;
  excerpt: string;
  img: string;
  date: string;
  views?: number;
};

const sampleArticles: Article[] = [
  {
    id: "a1",
    title: "Global Markets Rally After Positive Jobs Report",
    category: "Business",
    excerpt:
      "Stocks jumped across markets as new employment numbers beat expectations, signaling economic resilience.",
    img: "a.jpg",
    date: "Sep 12, 2025",
    views: 12400,
  },
  {
    id: "a2",
    title: "Breakthrough in Green Hydrogen Technology",
    category: "Science",
    excerpt:
      "Researchers unveil a cheaper method to produce green hydrogen — a potential game changer for clean energy.",
    img: "b.jpg",
    date: "Sep 10, 2025",
    views: 9300,
  },
  {
    id: "a3",
    title: "City Council Approves New Transit Plan",
    category: "Local",
    excerpt:
      "A multi-year plan aims to expand bus and light-rail service across the metro area, with prioritized funding.",
    img: "bb.jpg",
    date: "Sep 9, 2025",
    views: 4100,
  },
  {
    id: "a4",
    title: "Rising Star Releases Debut Album to Critical Acclaim",
    category: "Entertainment",
    excerpt:
      "The indie artist's debut blends electronic textures with folk songwriting — critics call it 'a confident beginning'.",
    img: "aa.jpg",
    date: "Sep 8, 2025",
    views: 15200,
  },
  {
    id: "a5",
    title: "How to Prepare Your Garden for Winter",
    category: "Lifestyle",
    excerpt:
      "Seasonal tips from experts: prune, mulch, and choose plants that will thrive next spring.",
    img: "c.jpg",
    date: "Sep 5, 2025",
    views: 2200,
  },
];

const categories = ["All", "Business", "Science", "Local", "Entertainment", "Lifestyle"];

export default function NewsPortal() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [dark, setDark] = useState(false);
  const [breakingItems] = useState([
    "Breaking: Major tech firm announces 20% workforce expansion.",
    "Alert: Severe weather warning issued for the coastal region.",
    "Update: New public transit fares to take effect Oct 1.",
  ]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const filtered = sampleArticles.filter((a) => {
    const matchesCategory = activeCategory === "All" || a.category === activeCategory;
    const matchesQuery =
      query.trim() === "" ||
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top bar */}
      <div className="bg-slate-100 dark:bg-slate-800">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">NewsPulse</div>
            <div className="hidden sm:block text-sm text-slate-600 dark:text-slate-300">
              Trusted news, real-time updates
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setDark((d) => !d)}
              className="px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
              aria-pressed={dark}
            >
              {dark ? "Light" : "Dark"}
            </button>
            <a
              href="#subscribe"
              className="text-sm px-3 py-1 bg-emerald-600 text-white rounded-full hover:scale-105 transition hidden sm:inline-block"
            >
              Subscribe
            </a>
          </div>
        </div>
      </div>

      {/* Breaking ticker */}
      <div className="bg-red-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-2 overflow-hidden">
          <div className="whitespace-nowrap animate-marquee">
            {breakingItems.map((item, idx) => (
              <span key={idx} className="inline-block mr-12 font-semibold">
                🔴 {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Hero + Search */}
      <header className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Stay Informed — <span className="text-emerald-600 dark:text-emerald-400">Every Hour</span>
            </h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl">
              Latest headlines, in-depth analysis, and local stories from trusted reporters.
            </p>

            <div className="mt-6 flex gap-3">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search headlines or topics..."
                className="flex-1 px-4 py-3 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 placeholder:text-slate-400 outline-none"
              />
              <button
                onClick={() => {}}
                className="px-5 py-3 bg-emerald-600 text-white rounded-full shadow hover:bg-emerald-500 transition"
              >
                Search
              </button>
            </div>
          </div>

          {/* Two small banners (images) */}
          <div className="flex-1 grid grid-cols-2 gap-4 w-full">
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <img
                src="e.jpg"
                alt="banner 1"
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-4">
                <div>
                  <div className="text-sm text-white font-semibold">Live Coverage</div>
                  <div className="text-xs text-slate-200">Reporter on the ground</div>
                </div>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <img
                src="d.jpg"
                alt="banner 2"
                className="w-full h-40 object-cover group-hover:scale-105 transition-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end p-4">
                <div>
                  <div className="text-sm text-white font-semibold">Investigative</div>
                  <div className="text-xs text-slate-200">In-depth reporting</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Categories */}
      <nav className="max-w-7xl mx-auto px-6">
        <div className="flex gap-3 overflow-x-auto pb-4">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActiveCategory(c)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition whitespace-nowrap ${
                activeCategory === c
                  ? "bg-emerald-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </nav>

      {/* Articles grid */}
      <main className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-6">
          {filtered.map((a) => (
            <article
              key={a.id}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow hover:shadow-lg overflow-hidden transition"
            >
              <div className="md:flex">
                <img
                  src={a.img}
                  alt={a.title}
                  className="w-full md:w-1/3 h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div className="text-xs uppercase font-semibold text-emerald-600">
                      {a.category}
                    </div>
                    <div className="text-xs text-slate-400">{a.date}</div>
                  </div>
                  <h3 className="mt-2 text-xl font-semibold">{a.title}</h3>
                  <p className="mt-3 text-slate-600 dark:text-slate-300">{a.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="text-sm text-slate-500 dark:text-slate-400">
                      {a.views?.toLocaleString() ?? "—"} views
                    </div>
                    <div className="flex gap-2">
                      <a className="text-sm text-emerald-600 hover:underline" href="#">
                        Read more
                      </a>
                      <button className="text-sm px-3 py-1 border rounded-full text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700">
                        Save
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}

          {filtered.length === 0 && (
            <div className="p-8 bg-white dark:bg-slate-800 rounded-2xl text-center">
              <p className="text-slate-600 dark:text-slate-300">No articles match your search.</p>
            </div>
          )}
        </section>

        {/* Sidebar */}
        <aside className="space-y-6">
          {/* Trending */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow">
            <h4 className="font-semibold text-lg mb-4">Trending</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md overflow-hidden">
                  <img src="https://source.unsplash.com/80x80/?breaking" alt="t1" className="object-cover w-full h-full" />
                </div>
                <div>
                  <div className="font-medium text-slate-800 dark:text-slate-100">Elections: What to Expect</div>
                  <div className="text-xs text-slate-500">5k reads</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-md overflow-hidden">
                  <img src="https://source.unsplash.com/80x80/?technology" alt="t2" className="object-cover w-full h-full" />
                </div>
                <div>
                  <div className="font-medium text-slate-800 dark:text-slate-100">AI startup raises $50M</div>
                  <div className="text-xs text-slate-500">8k reads</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div id="subscribe" className="bg-emerald-600 text-white rounded-2xl p-6 shadow">
            <h4 className="font-semibold text-lg">Newsletter</h4>
            <p className="text-sm mt-2">Get top stories in your inbox</p>
            <form className="mt-4 flex gap-2">
              <input
                type="email"
                placeholder="Email address"
                className="flex-1 px-3 py-2 rounded-md text-slate-900 outline-none"
              />
              <button className="px-4 py-2 bg-black rounded-md font-semibold">Subscribe</button>
            </form>
          </div>

          {/* Follow */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow text-sm">
            <h4 className="font-semibold mb-3">Follow Us</h4>
            <div className="flex gap-3">
              <a className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded-md" href="#">Twitter</a>
              <a className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded-md" href="#">Facebook</a>
              <a className="px-3 py-2 bg-slate-100 dark:bg-slate-700 rounded-md" href="#">Instagram</a>
            </div>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 mt-8">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <div className="font-bold text-emerald-600">NewsPulse</div>
            <div className="text-sm mt-2">Independent reporting. Trusted journalism.</div>
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="hover:underline">About</a>
            <a href="#" className="hover:underline">Advertise</a>
            <a href="#" className="hover:underline">Contact</a>
          </div>
        </div>
        <div className="border-t border-slate-200 dark:border-slate-700"></div>
        <div className="max-w-7xl mx-auto px-6 py-4 text-xs text-slate-500">© 2025 NewsPulse. All rights reserved.</div>
      </footer>

      {/* Tailwind extra styles (marquee) */}
      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-100%); }
        }
        .animate-marquee {
          display: inline-block;
          padding-left: 100%;
          animation: marquee 18s linear infinite;
        }
        /* dark mode helpers if tailwind not configured for dark: */
        :global(html.dark) .dark\\:bg-slate-800 { background-color: #0f172a; }
        :global(html.dark) .dark\\:text-slate-100 { color: #f8fafc; }
      `}</style>
    </div>
  );
}
