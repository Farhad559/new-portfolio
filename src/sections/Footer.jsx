const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <>
      <footer className="py-8 px-[5%] bg-(--bg2) border-t border-(--border)">
        <div className="max-w-275 mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <span className="font-[Syne] font-bold text-lg grad">
            {"<Alex.dev />"}
          </span>

          {/* copyrights */}
          <p className="text-sm text-(--text2) text-center">
            © {year} Alex Chen • Developed By{" "}
            <a href="https://uicode.in" className="text-white">
              UICode
            </a>
          </p>

          {/* Social Links */}
          <div className="flex gap-4">
            {["GitHub", "LinkedIn", "Twitter"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-sm text-(--text2) hover:text-(--accent) transition"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
