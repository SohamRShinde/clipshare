

const About = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex items-center justify-center p-8">
      <div className="max-w-3xl bg-gray-900 rounded-2xl shadow-xl p-10 border border-gray-800">
        <h1 className="text-4xl font-bold text-teal-400 mb-6 text-center">
          About ClipShare
        </h1>

        <p className="text-gray-300 leading-relaxed mb-6 text-lg">
          <span className="text-teal-300 font-medium">ClipShare</span> is a
          clean and minimal platform for sharing digital content with ease. It
          started with a simple idea — making it effortless to send short notes,
          snippets, or information securely and instantly.
        </p>

        <p className="text-gray-400 leading-relaxed mb-6">
          At its core, ClipShare focuses on simplicity and privacy. Every shared
          item generates a unique access code, allowing you or your recipient to
          retrieve it anytime — without unnecessary accounts, clutter, or
          tracking. Whether you’re collaborating, sharing ideas, or storing
          personal notes, ClipShare keeps it fast and straightforward.
        </p>

        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 mb-6">
          <h2 className="text-2xl font-semibold text-teal-400 mb-3">
            What Makes ClipShare Different
          </h2>
          <ul className="space-y-2 text-gray-300 list-disc pl-6">
            <li>Lightweight, focused, and privacy-first design.</li>
            <li>Simple code-based access for quick sharing.</li>
            <li>No unnecessary steps — just share and retrieve.</li>
            <li>
              Designed to grow with more sharing possibilities in the future.
            </li>
          </ul>
        </div>

        <p className="text-center text-gray-400 text-sm">
          Built with ❤️ by developers who value speed, privacy, and simplicity.
        </p>
      </div>
    </div>
  );
};

export default About;
