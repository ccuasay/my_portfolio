import Link from "next/link";

export default function Contact() {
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
            <Link href="/" className="hover:text-blue-600 font-semibold text-blue-600">
              Home
            </Link>
            <Link href="/about" className="hover:text-blue-600">
              About
            </Link>
            <Link href="/education" className="hover:text-blue-600">
              Education
            </Link>
            <Link href="/hobby" className="hover:text-blue-600">
              Hobbies
            </Link>
            <Link href="/contact" className="hover:text-blue-600 font-semibold">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* CONTACT SECTION */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-6 py-16">
        <div className="max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 bg-white/20 backdrop-blur-sm p-8 rounded-xl shadow-lg">
          
          {/* LEFT SIDE */}
          <div>
            <h1 className="text-4xl font-serif text-white font-bold mb-4">Get in Touch</h1>

            <p className="text-lg text-white font-bold mb-3">
              I'd like to hear from you!
            </p>

            <p className="text-white/90 font-bold leading-relaxed mb-8">
              If you have any inquiries or just want to say hi, please use the contact form!
            </p>

            {/* EMAIL */}
            <div className="flex items-center gap-3 mb-6">
              <span className="text-xl text-white">✉️</span>
              <a
                href="mailto:example@gmail.com"
                className="text-white underline font-bold hover:text-blue-400"
              >
                ccuasay@gbox.ncf.edu.ph
              </a>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-white font-bold">First Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 p-2 focus:outline-none rounded"
                />
              </div>
              <div>
                <label className="text-sm text-white font-bold">Last Name</label>
                <input
                  type="text"
                  className="w-full border border-gray-300 p-2 focus:outline-none rounded"
                />
              </div>
            </div>

            <div>
              <label className="text-sm text-white font-bold">Email *</label>
              <input
                type="email"
                className="w-full border border-gray-300 p-2 focus:outline-none rounded"
              />
            </div>

            <div>
              <label className="text-sm text-white font-bold">Message</label>
              <textarea
                className="w-full border border-gray-300 p-2 h-28 resize-none focus:outline-none rounded"
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
