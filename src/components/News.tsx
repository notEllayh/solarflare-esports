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
      <section style={{ backgroundColor: "#f4f4f2" }}>
        <div className="max-w-275 mx-auto px-6 md:px-12 py-16">
          <div className="flex items-center gap-3" style={{ color: "#4a4a4f" }}>
            <span
              className="w-5 h-5 rounded-full animate-spin block"
              style={{ border: "2px solid #d6d6d1", borderTopColor: "#FF6A00" }}
            />
            Loading news...
          </div>
        </div>
      </section>
    );

  if (articles.length === 0) return null;

  return (
    <section
      id="latest-news"
      style={{
        backgroundColor: "#f4f4f2",
        borderTop: "4px solid #FF6A00",
        borderBottom: "4px solid #0e0e10",
      }}
    >
    <div className="max-w-275 mx-auto px-6 md:px-12 py-16">
      <div className="flex items-end justify-between mb-10">
        <div>
          <p
            className="font-condensed font-black text-[14px] tracking-[0.2em] uppercase mb-3"
            style={{ color: "#C24E00" }}
          >
            Latest Updates
          </p>
          <h2
            className="font-condensed font-black uppercase leading-none"
            style={{ fontSize: "clamp(29px, 6vw, 72px)", color: "#0e0e10" }}
          >
            News
          </h2>
        </div>
        <Link
          to="/news"
          className="hidden md:inline-flex items-center px-7 py-3 font-condensed font-black text-[15px] tracking-widest uppercase whitespace-nowrap hover:bg-[#0e0e10] hover:text-white transition-colors duration-200"
          style={{ border: "2px solid #0e0e10", color: "#0e0e10" }}
        >
          All News →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {articles.map((article) => (
          <Link
            key={article.id}
            to={`/news/${article.id}`}
            className="relative flex flex-col p-7 group"
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e2e2de",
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
            <h3 className="font-condensed font-black text-[26px] uppercase leading-tight mb-3 text-[#0e0e10] group-hover:text-[#C24E00] transition-colors duration-200">
              {article.headline}
            </h3>
            <p
              className="text-[14px] leading-relaxed mb-6 line-clamp-3"
              style={{ color: "#4a4a4f" }}
            >
              {article.excerpt}
            </p>
            <div
              className="mt-auto flex items-center justify-between pt-4 text-[12px]"
              style={{ color: "#5a5a60", borderTop: "1px solid #e2e2de" }}
            >
              <span>
                {article.author} · {article.read_time}
              </span>
              <span
                className="font-condensed font-black text-[14px] tracking-widest uppercase"
                style={{ color: "#C24E00" }}
              >
                Read →
              </span>
            </div>
          </Link>
        ))}
      </div>

      <Link
        to="/news"
        className="md:hidden mt-6 flex items-center justify-center px-7 py-3.5 font-condensed font-black text-[16px] tracking-widest uppercase"
        style={{ border: "2px solid #0e0e10", color: "#0e0e10" }}
      >
        All News →
      </Link>
    </div>
    </section>
  );
}
