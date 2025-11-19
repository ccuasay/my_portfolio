import Link from "next/link";

export default function About() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat text-gray-900 relative"
      style={{ backgroundImage: "url('/bg.jpeg')" }}
    >

      {/* Overlay for readability */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* NAVBAR */}
      <nav className="w-full fixed top-0 left-0 bg-white shadow-sm z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-bold">Chris</h1>
          <div className="flex gap-6 text-lg">
            <Link href="/" className="hover:text-blue-600 font-semibold">home</Link>
            <Link href="/about" className="text-blue-600 font-semibold">About</Link>
            <Link href="/education" className="hover:text-blue-600">Education</Link>
            <Link href="/hobby" className="hover:text-blue-600">Hobbies</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
          </div>
        </div>
      </nav>

      {/* HERO-LIKE SECTION */}
      <section className="relative z-10 flex flex-col items-center justify-center px-6 pt-32 pb-16">
        
        <h2 className="text-5xl text-white font-extrabold mb-8 text-center">
  About Me
</h2>

        {/* Transparent Text Box */}
        <div className="w-full max-w-3xl bg-white/10 backdrop-blur-md shadow-none rounded-2xl p-8 border border-white/20">
          <p className="text-lg text-gray-900 whitespace-pre-line">
            {`Hi! I’m Chris Jebriel G. Cuasay, a Computer Science student who loves exploring and learning new things — especially when it comes to technology and innovation. I’m passionate about discovering how tech works and finding creative ways to apply it in solving real-world problems.

I enjoy expanding my knowledge and skills through hands-on projects, coding, and experimenting with new tools or frameworks. Every new challenge helps me grow both personally and academically, and motivates me to keep improving as a future developer.

I believe that technology has the power to shape the future, and I want to be part of that change — by continuously learning, building, and innovating.`}
          </p>
        </div>

      </section>
    </div>
  );
}
