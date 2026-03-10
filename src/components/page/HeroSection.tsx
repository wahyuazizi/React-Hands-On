
import Navbar from './../organisms/Navbar';
import Hero from './../organisms/Hero';

export default function HeroSection(){
  return(
    <section className="w-full h-screen bg-linear-to-r from-slate-50 to-violet-100 rounded-4xl">
      <Navbar/>
      <Hero/>
    </section>

  )
}