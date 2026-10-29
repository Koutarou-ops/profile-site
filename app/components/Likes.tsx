import { likes } from "../data/profile";

// 好きなことのカード（絵文字・好きなこと・なぜ好きか）
export default function Likes() {
  return (
    <section id="likes" className="section">
      <h2 className="section-title">好きなこと</h2>
      <div className="likes-grid">
        {likes.map((like) => (
          <div key={like.title} className="card like-card">
            <p className="like-emoji">{like.emoji}</p>
            <h3 className="like-title">{like.title}</h3>
            <p className="like-reason">{like.reason}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
