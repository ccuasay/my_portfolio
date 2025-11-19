import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat text-gray-900 relative"
      style={{ backgroundImage: "url('/bg.jpeg')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* NAVBAR */}
      <nav className="w-full fixed top-0 left-0 bg-white/40 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-xl font-bold">My Portfolio</h1>

          <div className="flex gap-6 text-lg">
            <Link href="/home" className="font-semibold text-blue-600">Home</Link>
            <Link href="/about" className="hover:text-blue-600">About</Link>
            <Link href="/education" className="hover:text-blue-600">Education</Link>
            <Link href="/hobby" className="hover:text-blue-600">Hobbies</Link>
            <Link href="/contact" className="hover:text-blue-600">Contact</Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative z-10 max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 px-6 pt-32">

        {/* LEFT TEXT */}
        <div>
          <h2 className="text-5xl font-extrabold leading-tight mb-4 text-white">
            Hi There,<br />
            I'm <span className="text-blue-400">Chris Cuasay</span>
          </h2>

          <p className="text-xl font-extrabold text-white mb-8">
            I am into Web Development
          </p>

          {/* ABOUT BUTTON */}
          <Link href="/about">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 transition">
              About Me ↓
            </button>
          </Link>

          {/* SOCIAL ICONS */}
          <div className="flex gap-4 mt-8 text-2xl text-white">
            <a href="#" className="hover:text-blue-300">💼</a>
            <a href="#" className="hover:text-blue-300">🐦</a>
            <a href="#" className="hover:text-blue-300">📸</a>
            <a href="#" className="hover:text-blue-300">💻</a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="mt-10 md:mt-0">
          <div className="w-72 h-72 rounded-2xl overflow-hidden shadow-2xl border-4 border-white/40 backdrop-blur-sm">
            <Image
              src="/me.jpeg"
              alt="My Photo"
              width={300}
              height={300}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </section>
    </div>
  );
}
