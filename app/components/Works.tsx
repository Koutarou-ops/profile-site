import Image from "next/image";
import { works } from "../data/profile";

// 作品カード（画面写真・説明・工夫したこと・使った技術・GitHub へのリンク）
export default function Works() {
  return (
    <section id="works" className="section">
      <h2 className="section-title">作ったもの</h2>
      <div className="works-list">
        {works.map((work) => (
          <article key={work.title} className="card work-card">
            {work.image && (
              <Image
                src={work.image}
                alt={`${work.title}の画面`}
                width={800}
                height={1500}
                className="work-image"
              />
            )}
            <div className="work-body">
              <h3 className="work-title">{work.title}</h3>
              <p className="work-summary">{work.summary}</p>
              <p className="work-point">
                <span className="work-label">工夫したこと</span>
                {work.point}
              </p>
              <ul className="tags">
                {work.tech.map((tech) => (
                  <li key={tech} className="tag">
                    {tech}
                  </li>
                ))}
              </ul>
              {work.github && (
                <a
                  href={work.github}
                  className="work-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub でコードを見る →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
