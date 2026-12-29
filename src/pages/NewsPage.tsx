import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";
import SEO from "../components/SEO";
import PageHero from "../components/PageHero";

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

export default function NewsPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await api.get<{ data: NewsArticle[] }>("/api/news");
        setArticles(res.data ?? []);
      } catch (err) {
        console.error("Failed to fetch news", err);
        setError(
          err instanceof Error ? err.message : "Could not reach the server",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, []);

  const divisions = [
    "All",
    ...Array.from(new Set(articles.map((a) => a.division).filter(Boolean))),
  ];
  const filtered =
    filter === "All" ? articles : articles.filter((a) => a.division === filter);
  const featured = filtered.find((a) => a.featured);
  const rest = filtered.filter((a) => !a.featured);

  return (
    <div style={{ backgroundColor: "#f4f4f2" }}>
      <SEO
        url="/news"
        title="News"
        description="Latest news, match reports and updates from Solar Flare Esports."
      />

      <PageHero
        eyebrow="Latest Updates"
        title="News"
        subtitle="Match reports, roster news and everything Solar Flare."
      />

      <section className="max-w-275 mx-auto px-6 md:px-12 py-16">
        {/* Filter tabs */}
        {articles.length > 0 && (
          <div className="flex gap-2 flex-wrap mb-10">
            {divisions.map((d) => {
              const on = filter === d;
              return (
                <button
                  key={d}
                  onClick={() => setFilter(d)}
                  className="px-5 py-2.5 font-condensed font-black text-[15px] tracking-widest uppercase transition-colors duration-200"
                  style={{
                    backgroundColor: on ? "#FF6A00" : "#ffffff",
                    color: on ? "#0e0e10" : "#0e0e10",
                    border: on ? "2px solid #FF6A00" : "2px solid #c9c9c4",
                  }}
                >
                  {d}
                </button>
              );
            })}
          </div>
        )}

        {loading ? (
          <div
            className="flex items-center justify-center py-20 gap-3"
            style={{ color: "#4a4a4f" }}
          >
            <span
              className="w-6 h-6 rounded-full animate-spin block"
              style={{ border: "2px solid #d6d6d1", borderTopColor: "#FF6A00" }}
            />
            Loading news...
          </div>
        ) : error ? (
          <div
            className="p-8 text-center"
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e2e2de",
              borderTop: "4px solid #ff6b6b",
            }}
          >
            <p className="font-condensed font-black text-[28px] uppercase text-[#0e0e10] mb-2">
              Couldn't load the news
            </p>
            <p className="text-[15px] mb-1" style={{ color: "#4a4a4f" }}>
              The news server didn't respond. Please try again in a moment.
            </p>
            <p className="text-[12px]" style={{ color: "#5a5a60" }}>
              ({error})
            </p>
          </div>
        ) : articles.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-condensed font-black text-[32px] uppercase text-[#0e0e10] mb-2">
              No articles yet
            </p>
            <p className="text-[15px]" style={{ color: "#4a4a4f" }}>
              Check back soon for updates.
            </p>
          </div>
        ) : (
          <>
            {/* Featured article */}
            {featured && (
              <Link
                to={`/news/${featured.id}`}
                className="block mb-3 group transition-colors duration-200 hover:bg-[#fff4ea]"
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e2de",
                  borderLeft: "6px solid #FF6A00",
                }}
              >
                <div className="p-8 md:p-10">
                  <div className="flex items-center gap-3 mb-5 flex-wrap">
                    <span
                      className="text-[12px] font-black tracking-[0.14em] uppercase px-3 py-1"
                      style={{ backgroundColor: "#FF6A00", color: "#0e0e10" }}
                    >
                      Featured
                    </span>
                    {featured.tag && (
                      <span
                        className="text-[12px] font-black tracking-[0.14em] uppercase"
                        style={{ color: "#C24E00" }}
                      >
                        {featured.tag}
                      </span>
                    )}
                  </div>
                  <h2 className="font-condensed font-black text-[24px] md:text-[52px] uppercase leading-none text-[#0e0e10] mb-4 group-hover:text-[#C24E00] transition-colors duration-200">
                    {featured.headline}
                  </h2>
                  <p
                    className="text-[16px] leading-relaxed mb-6 max-w-2xl"
                    style={{ color: "#4a4a4f" }}
                  >
                    {featured.excerpt}
                  </p>
                  <div
                    className="flex items-center gap-4 text-[13px] flex-wrap"
                    style={{ color: "#4a4a4f" }}
                  >
                    <span>{featured.author}</span>
                    <span>·</span>
                    <span>{featured.date}</span>
                    <span>·</span>
                    <span>{featured.read_time}</span>
                  </div>
                </div>
              </Link>
            )}

            {/* Article grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {rest.map((article) => (
                <Link
                  key={article.id}
                  to={`/news/${article.id}`}
                  className="flex flex-col p-7 group transition-colors duration-200 hover:bg-[#fff4ea]"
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
                  <h3 className="font-condensed font-black text-[26px] uppercase leading-tight text-[#0e0e10] mb-3 group-hover:text-[#C24E00] transition-colors duration-200">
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
                    style={{ color: "#4a4a4f", borderTop: "1px solid #d6d6d1" }}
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
          </>
        )}
      </section>
    </div>
  );
}
