export default function Navbar() {
  return (
    <nav className="fixed top-0 inset-x-0 z-10 flex justify-center gap-8 py-5 text-gray-300">
      <a href="#home">Home</a>
      <a href="#about">About</a>
      <a href="#portfolio">Portfolio</a>
      <a href="#contact">Contact</a>
    </nav>
  )
}