const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-black">

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6">

        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">

          {/* Logo */}
          <a
            href="#home"
            className="w-fit text-lg font-bold tracking-tight transition duration-300 hover:text-zinc-300"
          >
            SAGAR<span className="text-zinc-600">.</span>
          </a>

          {/* Copyright */}
          <p className="text-xs text-zinc-600 sm:text-sm">
            © 2026 Sagar Motekar. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-6">

            <a
              href="https://github.com/Sagarmotekar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 transition duration-300 hover:text-white"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/sagar-motekar-514650258/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-zinc-500 transition duration-300 hover:text-white"
            >
              LinkedIn
            </a>

            <a
              href="mailto:sagarmotekar973@gmail.com"
              className="text-sm text-zinc-500 transition duration-300 hover:text-white"
            >
              Email
            </a>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer