import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { FIRM_CONFIG } from "../config/firmConfig";
import { ArrowLeft, Clock, Calendar, Tag, Share2 } from "lucide-react";
import slide8 from "../asset/slide8.jpg";
import slide7 from "../asset/slide7.jpg";
import slide6 from "../asset/slide6.jpg";

export default function Insights() {
  const [searchParams, setSearchParams] = useSearchParams();
  const articleId = searchParams.get("id");
  const images = [slide8, slide7, slide6];

  const selectedArticle = FIRM_CONFIG.insights.find((a) => a.id === articleId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [articleId]);

  return (
    <>
      {/* Page Hero */}
      <section
        className="py-12 bg-[#0B1F33] text-white border-b border-[#1F2933]"
        style={{ backgroundImage: "radial-gradient(ellipse at 85% 10%, rgba(176, 141, 87, 0.08), transparent 50%)" }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
          {selectedArticle ? (
            <div>
              <button
                onClick={() => setSearchParams({})}
                className="inline-flex items-center gap-2 text-xs font-mono text-[#B08D57] hover:underline mb-4 cursor-pointer"
              >
                <ArrowLeft size={14} /> Back to All Insights
              </button>
              <div className="flex items-center gap-3 text-xs font-mono text-[#B08D57] mb-3">
                <span className="px-3 py-1 rounded-[3px] bg-[#1F2933] border border-[#B08D57]/30">
                  {selectedArticle.category}
                </span>
                <span>{selectedArticle.date}</span>
                <span>&bull;</span>
                <span>{selectedArticle.readTime}</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">
                {selectedArticle.title}
              </h1>
            </div>
          ) : (
            <div>
              <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
                Legal Knowledge & Analysis
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 tracking-tight">
                Legal Insights
              </h1>
              <p className="text-[#F8F7F3]/75 font-sans text-base sm:text-lg mt-3 max-w-[560px]">
                Authoritative commentary and practical guidance on commercial contracts, litigation strategy, and statutory compliance in Nigeria.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-[#F8F7F3]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
          {selectedArticle ? (
            <div className="max-w-3xl mx-auto bg-white border border-[#D9D6CE] rounded-[3px] p-6 sm:p-10 shadow-sm">
              <div className="aspect-[16/9] mb-8 overflow-hidden rounded-[3px] bg-[#0B1F33]">
                <img
                  src={images[0]}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="prose prose-lg max-w-none text-[#52606D] font-sans whitespace-pre-line leading-relaxed text-base sm:text-lg">
                {selectedArticle.content}
              </div>

              <div className="mt-12 pt-8 border-t border-[#D9D6CE] flex flex-wrap items-center justify-between gap-4">
                <button
                  onClick={() => setSearchParams({})}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F33] hover:text-[#B08D57] transition-colors"
                >
                  <ArrowLeft size={16} /> Back to All Articles
                </button>
                <Link
                  to="/law-firm/contact"
                  className="inline-flex items-center justify-center px-6 py-2.5 bg-[#0B1F33] text-white text-xs font-semibold rounded-[3px] hover:bg-[#B08D57] transition-colors"
                >
                  Discuss With Our Lawyers
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {FIRM_CONFIG.insights.map((article, idx) => (
                <article
                  key={article.id}
                  className="bg-white border border-[#D9D6CE] rounded-[3px] overflow-hidden flex flex-col justify-between group hover:border-[#B08D57] hover:shadow-[0_6px_20px_rgba(11,31,51,0.06)] transition-all duration-300"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#0B1F33]">
                      <img
                        src={images[idx % images.length]}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 text-xs font-mono rounded-[3px] bg-[#0B1F33]/90 text-[#B08D57] border border-[#B08D57]/30 backdrop-blur-sm">
                          {article.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="text-xs font-mono text-[#52606D] mb-2">
                        {article.date} &bull; {article.readTime}
                      </div>
                      <h3 className="font-serif text-xl font-bold text-[#0B1F33] group-hover:text-[#B08D57] transition-colors leading-snug mb-3">
                        <button
                          onClick={() => setSearchParams({ id: article.id })}
                          className="text-left bg-transparent border-none p-0 font-serif font-bold text-[#0B1F33] hover:text-[#B08D57] cursor-pointer"
                        >
                          {article.title}
                        </button>
                      </h3>
                      <p className="font-sans text-sm text-[#52606D] leading-relaxed line-clamp-3">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <button
                      onClick={() => setSearchParams({ id: article.id })}
                      className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#0B1F33] uppercase tracking-wider group-hover:text-[#B08D57] transition-colors bg-transparent border-none cursor-pointer p-0"
                    >
                      Read Article &rarr;
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
