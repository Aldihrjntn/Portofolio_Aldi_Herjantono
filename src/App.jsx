import './App.css'
import profilePict from '../src/img/aldi.jpg'


export default function App() {
  return (
    <div className="min-h-screen max-w-full bg-gradient-to-b bg-stone-100 to-white text-gray-900">
      {/* Navbar */}
      <header className="relative bg-gray-900 text-white py-24 text-center overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>

        <h1 className="relative text-5xl font-extrabold mb-4">Aldi Herjantono</h1>
        <p className="relative text-lg text-gray-300 max-w-2xl mx-auto">
          Frontend Developer
        </p>
        <div className="relative mt-8 space-x-4">
          <a href="#projects" className="px-6 py-3 bg-white text-black rounded-lg shadow">
            View Projects
          </a>
          <a href="#contact" className="px-6 py-3 border border-white rounded-lg">
            Contact Me
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6">
        {/* Hero */}
        <section className="flex flex-col justify-center items-center text-center min-h-screen" id="hero">
          <img
            src={profilePict}
            alt="profile"
            className="w-40 h-40 rounded-full shadow-xl border-4 border-blue-500 mb-6"
          />
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">Hi, I’m Aldi 👋</h2>
          <p className="mt-3 text-lg text-gray-600 max-w-xl">
            I'm a Junior Frontend Developer based in Indonesia who loves building beautiful and functional web applications using
          </p>
          <a
            href="#contact"
            className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition text-sm font-medium"
          >
            Contact Me
          </a>
        </section>

        {/* About */}
        <section id="about" className="flex flex-col justify-center items-center text-center min-h-screen">
          <h3 className="text-3xl font-bold mb-6 text-gray-900">About Me</h3>
          <p className="text-gray-600 leading-relaxed max-w-2xl">
             Saya seorang entry level front end, saya lulusan D3 jurusan elektronika. berawal dari coding di Arduino, saya belajar untuk mencoba develop website yang kemudian saya mengikuti program bootcamp Full Stack Developer di harisenin.com. saya sempat merasa ragu namun dengan support dari pasangan, saya merasa lebih mantap.
		3. kelebihan saya memiliki beberapa hardskill lain diluar IT yaitu terkait fotografi, dan videografi.
          </p>
        </section>

        {/* Projects */}
        <section id="projects" className="py-24">
          <h3 className="text-3xl font-bold mb-10 text-gray-900">Projects</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((p) => (
              <div
                key={p}
                className="p-6 rounded-xl shadow-lg border bg-white hover:shadow-2xl transition"
              >
                <h4 className="font-semibold text-lg mb-2">Project {p}</h4>
                <p className="text-sm text-gray-600 mb-4">
                 not available yet
                </p>
                <a href="#" className="text-blue-600 font-medium hover:underline">View Project →</a>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 text-center">
          <h3 className="text-3xl font-bold mb-6">Get In Touch</h3>
          <p className="text-gray-600 mb-4">Tertarik kerja sama? Yuk ngobrol!</p>
          <a
            href="mailto:aldi@email.com"
            className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 transition font-medium"
          >
            Say Hello ✉️
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer className="text-center py-6 border-t text-sm text-gray-500">
        © 2025 Aldi. Built with <span className="text-blue-600">Vite + React + Tailwind v4</span>.
      </footer>
    </div>
  );
}