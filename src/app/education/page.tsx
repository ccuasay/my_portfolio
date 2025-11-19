import { Award } from "lucide-react";
import Link from "next/link";

export default function Education() {
  const educationList = [
    {
      school: "Naga College Foundation Inc",
      year: "2024-2026",
      degree: "Bachelor Of Science In Computer Science",
    },
    {
      school: "Minalabac National High School",
      year: "2021-2024",
      level: "Senior High School",
      degree: "General Academic Strand",
    },
    {
      school: "Minalabac National High School",
      year: "2018-2021",
      level: "Junior High School",
    },
    {
      school: "Malitog Elementary School",
      year: "2012-2018",
    },
  ];

  const achievementList = [
    {
      award: "Best in Voluntarism",
      year: "2024-current",
    },
    {
      award: "With Honor - Research Recipient",
      year: "2021-2024",
    },
    {
      award: "With Honor",
      year: "2018-2021",
    },
    {
      award: "With Honor",
      year: "2012-2018",
    },
  ];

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
            <Link href="/education" className="hover:text-blue-600 font-semibold">
              Education
            </Link>
            <Link href="/hobby" className="hover:text-blue-600">
              Hobbies
            </Link>
            <Link href="/contact" className="hover:text-blue-600">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* CONTENT */}
      <div className="relative z-10 flex justify-center items-start min-h-screen px-6 py-32">
        {/* Blurred Content Box */}
        <div className="backdrop-blur-md bg-white/20 rounded-2xl p-8 max-w-6xl w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Education Column */}
            <div className="flex flex-col h-full">
              <h2 className="text-3xl font-bold text-white mb-6">Education</h2>
              <div className="flex-1 flex flex-col gap-6">
                {educationList.map((edu, idx) => (
                  <div key={idx} className="bg-white/20 p-6 rounded-lg shadow-lg flex-1">
                    <h3 className="font-bold text-lg text-white">{edu.school}</h3>
                    <p className="font-semibold text-black">{edu.year}</p>
                    {edu.degree && <p className="font-semibold text-white/90">{edu.degree}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* Achievement Column */}
            <div className="flex flex-col h-full">
              <h2 className="text-3xl font-bold text-white mb-6">Achievements</h2>
              <div className="flex-1 flex flex-col gap-6">
                {achievementList.map((ach, idx) => (
                  <div key={idx} className="bg-white/20 p-6 rounded-lg shadow-lg flex-1">
                    <h3 className="font-bold text-lg text-white">{ach.award}</h3>
                    <p className="font-semibold text-black">{ach.year}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
