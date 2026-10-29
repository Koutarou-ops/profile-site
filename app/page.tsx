import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Likes from "./components/Likes";
import Works from "./components/Works";
import Contact from "./components/Contact";
import { profile } from "./data/profile";

// ページ本体。部品を上から順に並べるだけ
export default function Home() {
  return (
    <>
      <Header />
      <main className="container">
        <Hero />
        <About />
        <Likes />
        <Works />
        <Contact />
      </main>
      <footer className="footer">© 2026 {profile.name}</footer>
    </>
  );
}
