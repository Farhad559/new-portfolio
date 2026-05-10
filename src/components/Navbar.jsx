import { Moon, Sun, Menu, X } from "lucide-react";
import { NAV } from "../data/nav";
import linkedin from "../assets/images/linkedin.png";
import { useEffect, useState } from "react";

const Navbar = ({ theme, toggle }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const scroll = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };
  useEffect(() => {
    const close = () => setOpen(false);
    window.addEventListener("resize", close);
    return () => window.removeEventListener("resize", close);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-1000 transition-all duration-300 px-[5%] ${scrolled ? "bg-[rgba(10,10,15,0.9)] backdrop-blur-lg border-b border-(--border)" : "bg-transparent"}`}
      >
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <span className="font-[Syne] font-extrabold text-[22px] grad">
            Farhad.Nuri
          </span>

          <div className="flex items-center gap-2">
            {/* Desktop Nav */}

            <div className="hidden xl:flex gap-5">
              {NAV.map((n) => (
                <button
                  key={n}
                  onClick={() => scroll(n.toLowerCase())}
                  className="bg-none border-none text-(--text2) cursor-pointer px-3 py-1.5 rounded-md font-[DM Sans] text-[13px] font-medium hover:text-(--accent) transition-all duration-300"
                >
                  {n}
                </button>
              ))}
            </div>
            <button
              onClick={toggle}
              className="hidden xl:flex bg-(--bg3) border border-(--border) rounded-lg w-9 h-9 items-center justify-center"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={toggle}
              className="xl:hidden bg-(--bg3) border border-(--border) rounded-lg w-9 h-9 flex items-center justify-center"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            <button
              onClick={() => setOpen(!open)}
              className="xl:hidden bg-(--bg3) border border-(--border) rounded-lg w-9 h-9 flex items-center justify-center"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
            {/* Mobile Menu */}
      <div className={`xl:hidden absolute top-full left-0 w-full bg-(--bg2) border-t border-(--border) transition-all duration-300 overflow-hidden ${open ? "max-h-96 py-4" : "max-h-0"}`}>
        <div className="flex flex-col items-center gap-3">
          {NAV.map((n) => (
            <button
              key={n}
              onClick={() => scroll(n.toLowerCase())}
              className="text-(--text2) px-4 py-2 rounded-md text-sm hover:text-(--text)"
            >
              {n}
            </button>
          ))}
        </div>
      </div>
      {/* Linkedin */}
      <a
        href="https://linkedin.com"
        target="_blank"
        className="bg-linear-to-r from-[#0077b5] to-[#00a0dc] rounded-lg w-9 h-9 flex items-center justify-center no-underline text-sm font-bold text-white p-2"
      >
        <img src={linkedin} alt="linkedin-icon" />
      </a>
          </div>
        </div>
      </nav>
    </>
  );
};
export default Navbar;
