import Image from "next/image";
import { profile } from "../data/profile";

// ページの最初に出る、アイコン・名前・大学・ひとこと
export default function Hero() {
  return (
    <section id="top" className="hero">
      {profile.iconImage ? (
        <Image
          src={profile.iconImage}
          alt={profile.name}
          width={120}
          height={120}
          className="hero-icon"
        />
      ) : (
        <div className="hero-icon">{profile.iconText}</div>
      )}
      <h1 className="hero-name">{profile.name}</h1>
      <p className="hero-school">
        {profile.university} {profile.grade}
      </p>
      <p className="hero-catch">{profile.catchphrase}</p>
    </section>
  );
}
