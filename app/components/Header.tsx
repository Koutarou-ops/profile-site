import { profile } from "../data/profile";

// ページの上に貼りつく、名前とページ内リンク
// href="#about" は「id が about の場所まで移動する」という意味
// （about・likes・works・contact の場所は、手順4〜7で作る）
export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <a href="#top" className="header-name">
          {profile.name}
        </a>
        <nav className="header-nav">
          <a href="#about">プロフィール</a>
          <a href="#likes">好きなこと</a>
          <a href="#works">作ったもの</a>
          <a href="#contact">連絡先</a>
        </nav>
      </div>
    </header>
  );
}
