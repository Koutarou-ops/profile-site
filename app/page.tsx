import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";

// ページ本体。部品を上から順に並べるだけ
export default function Home() {
  return (
    <>
      <Header />
      <main className="container">
        <Hero />
        <About />
      </main>
    </>
  );
}
