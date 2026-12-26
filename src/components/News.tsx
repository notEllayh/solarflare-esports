import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

interface NewsArticle {
  id: string;
  tag: string;
  date: string;
  headline: string;
  excerpt: string;
  author: string;
  read_time: string;
  division: string;
  featured: boolean;
}

export default function News() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await api.get<{ data: NewsArticle[] }>("/api/news");
        setArticles((res.data ?? []).slice(0, 3));
      } catch {
        console.error("Failed to fetch news");
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  if (loading)
    return (
      <section className="max-w-275 mx-auto px-6 md:px-12 py-16">
        <div className="flex items-center gap-3" style={{ color: "#aaaaaa" }}>
          <span
            className="w-5 h-5 rounded-full animate-spin block"
            style={{ border: "2px solid #2a2a2e", borderTopColor: "#FF6A00" }}
          />
          Loading news...
        </div>
      </section>
    );

  if (articles.length === 0) return null;

  return (
    <section id="latest-news" className="max-w-275 mx-auto px-6 md:px-12 py-16">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#FF6A00" }}
          >
            Latest Updates
          </p>
          <h2
            className="font-condensed font-black uppercase leading-none text-white"
            style={{ fontSize: "clamp(40px, 6vw, 72px)" }}
          >
            News
          </h2>
        </div>
        <Link
          to="/news"
          className="hidden md:inline-flex items-center px-7 py-3 font-condensed font-black text-[15px] tracking-widest uppercase text-white whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200"
          style={{ border: "2px solid #FFFFFF" }}
        >
          All News →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {articles.map((article) => (
          <Link
            key={article.id}
            to={`/news/${article.id}`}
            className="relative flex flex-col p-7 group transition-colors duration-200 hover:bg-[#222226]"
            style={{
              backgroundColor: "#1a1a1d",
              borderTop: "4px solid #FF6A00",
            }}
          >
            {article.tag && (
              <span
                className="self-start text-[11px] font-black tracking-[0.14em] uppercase px-2.5 py-1 mb-4"
                style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
              >
                {article.tag}
              </span>
            )}
            <h3 className="font-condensed font-black text-[26px] uppercase leading-tight text-white mb-3 group-hover:text-[#FFB800] transition-colors duration-200">
              {article.headline}
            </h3>
            <p
              className="text-[14px] leading-relaxed mb-6 line-clamp-3"
              style={{ color: "#aaaaaa" }}
            >
              {article.excerpt}
            </p>
            <div
              className="mt-auto flex items-center justify-between pt-4 text-[12px]"
              style={{ color: "#aaaaaa", borderTop: "1px solid #2a2a2e" }}
            >
              <span>
                {article.author} · {article.read_time}
              </span>
              <span
                className="font-condensed font-black text-[14px] tracking-widest uppercase"
                style={{ color: "#FF6A00" }}
              >
                Read →
              </span>
            </div>
          </Link>
        ))}
      </div>

      <Link
        to="/news"
        className="md:hidden mt-6 flex items-center justify-center px-7 py-3.5 font-condensed font-black text-[16px] tracking-widest uppercase text-white"
        style={{ border: "2px solid #FFFFFF" }}
      >
        All News →
      </Link>
    </section>
  );
}
