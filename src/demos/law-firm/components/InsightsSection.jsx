import { Link } from "react-router-dom";
import { FIRM_CONFIG } from "../config/firmConfig";
import { ArrowRight, BookOpen } from "lucide-react";
import slide8 from "../asset/slide8.jpg";
import slide7 from "../asset/slide7.jpg";
import slide6 from "../asset/slide6.jpg";

export default function InsightsSection() {
  const images = [slide8, slide7, slide6];

  return (
    <section className="py-16 bg-[#FFFFFF] border-b border-[#D9D6CE]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 text-center md:text-left">
          <div>
            <span className="inline-flex items-center gap-2.5 font-mono text-[11.5px] uppercase tracking-[0.16em] text-[#B08D57]">
              Legal Commentary & News
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1F33] mt-3 tracking-tight">
              Legal Insights
            </h2>
            <p className="font-sans text-base text-[#52606D] mt-2 max-w-xl mx-auto md:mx-0">
              Practical perspectives on business contracts, dispute resolution, regulatory compliance, and statutory rights in Nigeria.
            </p>
          </div>
          <Link
            to="/law-firm/insights"
            className="inline-flex items-center gap-2 px-6 py-3 font-semibold text-sm rounded-[3px] border border-[#D9D6CE] text-[#0B1F33] hover:border-[#0B1F33] transition-all duration-200 self-center md:self-auto"
          >
            View All Insights
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* 3 Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FIRM_CONFIG.insights.map((article, idx) => (
            <article
              key={article.id}
              className="bg-[#F8F7F3] border border-[#D9D6CE] rounded-[3px] overflow-hidden flex flex-col justify-between group hover:border-[#B08D57] hover:shadow-[0_6px_20px_rgba(11,31,51,0.06)] transition-all duration-300"
            >
              <div>
                {/* Image */}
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

                {/* Content */}
                <div className="p-6">
                  <div className="text-xs font-mono text-[#52606D] mb-2">
                    {article.date} &bull; {article.readTime}
                  </div>
                  <h3 className="font-serif text-xl font-bold text-[#0B1F33] group-hover:text-[#B08D57] transition-colors leading-snug mb-3">
                    <Link to={`/law-firm/insights?id=${article.id}`}>
                      {article.title}
                    </Link>
                  </h3>
                  <p className="font-sans text-sm text-[#52606D] leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <Link
                  to={`/law-firm/insights?id=${article.id}`}
                  className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#0B1F33] uppercase tracking-wider group-hover:text-[#B08D57] transition-colors"
                >
                  Read Article <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
