import Image from "next/image";

export default function Home() {
  return (
    <main style={{ textAlign: "center", padding: "40px" }}>
      <h1>Welcome to My Website</h1>
      <p>This is the Home Page built with Next.js and TypeScript.</p>
      <Image src="/zirwa1.jpg" alt="Home Image" width={400} height={250} />
      <nav style={{ marginTop: "20px" }}>
        <a href="/about" style={{ margin: "0 15px" }}>About</a>
        <a href="/contact" style={{ margin: "0 15px" }}>Contact</a>
      </nav>
    </main>
  );
}
