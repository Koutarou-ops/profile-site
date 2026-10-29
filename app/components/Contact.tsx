import { profile } from "../data/profile";

// 連絡先（メールと GitHub）
export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="section-title">連絡先</h2>
      <div className="card">
        <dl className="contact-list">
          <dt>メール</dt>
          <dd>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </dd>
          <dt>GitHub</dt>
          <dd>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              {profile.github}
            </a>
          </dd>
        </dl>
      </div>
    </section>
  );
}
