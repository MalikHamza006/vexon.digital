<<<<<<< HEAD
export default function About() {
  return (
    <div className="pt-32 min-h-screen bg-gradient-to-br from-[#1A1A2E] via-[#16213E] to-[#0F3460]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            About Us
          </h1>
          <p className="text-gray-300 text-lg leading-relaxed">
            We design and develop digital experiences that help brands grow, scale, and succeed in the digital world.
          </p>
          
          {/* Optional: Add more content here */}
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-[#F5A623] transition-all">
              <h3 className="text-[#F5A623] font-semibold text-lg mb-2">Our Mission</h3>
              <p className="text-gray-400 text-sm">
                To empower businesses with cutting-edge digital solutions that drive growth and create lasting impact.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-[#F5A623] transition-all">
              <h3 className="text-[#F5A623] font-semibold text-lg mb-2">Our Vision</h3>
              <p className="text-gray-400 text-sm">
                To be the go-to digital partner for brands seeking innovation, excellence, and measurable results.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
=======
import About from "../sections/About"

export default function AboutPage() {
  return <About />
>>>>>>> b6cdd3f4993abc282c2e07b95114738af96d01da
}