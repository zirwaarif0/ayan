import Image from "next/image";

export default function About() {
  return (
    <main style={{ textAlign: "center", padding: "40px" }}>
      <h1>About Us</h1>
      <p>We are passionate developers creating amazing Next.js websites.</p>
      <Image src="/zirwa.jpg" alt="About Image" width={400} height={250} />
      <nav style={{ marginTop: "20px" }}>
        <a href="/">Home</a> | <a href="/contact">Contact</a>
      </nav>
    </main>
  );
}
