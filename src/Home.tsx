 import profilePhoto from './assets/picture.png'

export default function Home() {
  return (
    <section className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center gap-12 px-6 overflow-hidden">
      <div className = "max-w-xl text-center md:text-left">
          <p className="text-emerald-400">Hi, I'm John Carlo Denila</p>
          <h1 className="my-4 text-4xl md:text-6xl font-bold">Full-Stack Developer & <span className="text-emerald-400">Tech VA</span></h1> 
          <p className="text-gray-400"> I build websites and handle the techy stuff so you don't have to</p>
          <a href="#contact" className="inline-block mt-4 rounded-full bg-[#c6f36b] px-6 py-3 text-black font-medium transition hover:scale-105 hover:bg-[#d8ff85]">Hire me</a>
        </div> 
        <div className="relative flex shrink-0 items-end justify-center">
          <div className ="absolute bottom-0 size-72  rounded-full bg-emerald-500/30 blur-3xl"/>
          <span className= "absolute inset-0 flex items-center justify-center whitespace-nowrap text-7xl md:text-9xl font-black text-white/10 select-none">PORTFOLIO</span>
          <img src={profilePhoto} alt="John Carlo Denila" className="relative h-80 md:h-[28rem] object-contain [mask-image:linear-gradient(to_bottom,black_75%,transparent)]" />
        </div>
    </section>
  )
}
