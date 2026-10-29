import { profile } from "../data/profile";

// 自己紹介文と、使える技術のタグ
export default function About() {
  return (
    <section id="about" className="section">
      <h2 className="section-title">プロフィール</h2>
      <div className="card">
        <p className="about-text">{profile.introduction}</p>
        <h3 className="about-subtitle">使える技術・学んでいること</h3>
        <ul className="tags">
          {profile.skills.map((skill) => (
            <li key={skill} className="tag">
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
