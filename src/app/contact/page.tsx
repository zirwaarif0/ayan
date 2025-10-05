import Image from "next/image";

export default function Contact() {
  return (
    <main style={{ textAlign: "center", padding: "40px" }}>
      <h1>Contact Us</h1>
      <p>Email: zirwakhan756@gmail.com</p>
      <Image src="/zirwa2.jpg" alt="Contact Image" width={400} height={250} />
      <nav style={{ marginTop: "20px" }}>
        <a href="/">Home</a> | <a href="/about">About</a>
      </nav>
    </main>
  );
}
