// サイトに載せる内容をまとめたファイル。
// 文章を変えたいときは、このファイルだけ直せばよい。

// 好きなこと 1つぶんの項目
export type Like = {
  emoji: string; // カードに出す絵文字
  title: string; // 好きなこと
  reason: string; // なぜ好きか（1行）
};

// 作品 1つぶんの項目
export type Work = {
  title: string; // 作品名
  summary: string; // 何を解決するか・どんなものか（1行）
  point: string; // 工夫したこと（1〜2行）
  tech: string[]; // 使った技術
  github: string; // GitHub の URL（まだ無いときは ""）
  image: string; // 画面写真の場所（public/ から先。無いときは ""）
  fullImage?: string; // 拡大したときに出す、サイト全体の写真（省略したら image を使う）
};

export const profile = {
  name: "たろう", // 面接のときに本名へ変える
  iconText: "た", // アイコンの丸に出す文字（写真に替えるときは iconImage を使う）
  iconImage: "", // 写真の場所。例: "/images/me.jpg"（public/images に写真を置く）
  university: "中部大学 工学部 情報工学科",
  grade: "2年",
  catchphrase: "（あとで入れる）ひとこと自己紹介",
  introduction:
    "（あとで入れる）自己紹介文。どんなことに興味があり、何を学んでいるかを3〜4行で書く。",
  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "Next.js",
    "Git / GitHub",
    "Claude Code",
  ],
  email: "code1189x009@gmail.com",
  github: "https://github.com/Koutarou-ops",
};

export const likes: Like[] = [
  { emoji: "⭐", title: "（あとで入れる）好きなこと1", reason: "（あとで入れる）なぜ好きか" },
  { emoji: "⭐", title: "（あとで入れる）好きなこと2", reason: "（あとで入れる）なぜ好きか" },
  { emoji: "⭐", title: "（あとで入れる）好きなこと3", reason: "（あとで入れる）なぜ好きか" },
];

// 上にあるものほど、ページの上に出る（学習プラン → 割り勘 → このサイト の順）
export const works: Work[] = [
  {
    title: "8週間学習プランのページ",
    summary:
      "Claude Code の8週間学習プランを、カードや表で読みやすくまとめた Web ページ",
    point:
      "スマホのような狭い画面では、横に並んだ箱を縦に並べ替えて読みやすくした",
    tech: ["HTML", "CSS"],
    github: "https://github.com/Koutarou-ops/hello-html",
    image: "/images/hello-html.png",
  },
  {
    title: "飲み会かんたん割り勘",
    summary:
      "先輩・同期・後輩で払う割合を変えた割り勘を、すぐに計算できる Web ページ",
    point:
      "小数の計算のずれで金額が1円多くなるのを防ぐため、割合を10倍した整数にしてから計算した",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Koutarou-ops/warikan",
    image: "/images/warikan.png",
  },
  {
    title: "この自己紹介サイト",
    summary: "インターンの面接官に、自分と作品を知ってもらうための1ページのサイト",
    point:
      "載せる文章を1つのファイルにまとめ、作品を足すだけでカードが増えるようにした",
    tech: ["Next.js", "TypeScript", "CSS"],
    github: "", // GitHub に公開したら URL を入れる
    image: "/images/profile-site.png",
  },
];
