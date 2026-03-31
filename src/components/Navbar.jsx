import {useState} from "react";
import {Link, NavLink} from "react-router-dom";
import Logo from "/logo.svg";

function Navbar() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    {label: "Home", to: "/"},
    {label: "About", to: "/about"},
    {label: "Services", to: "/services"},
    {label: "Process", to: "/process"},
    {label: "Gallery", to: "/gallery"},
    {label: "Contact", to: "/contact"},
  ];

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        <Link to="/">
          <img src={Logo} alt="logo" className="w-32" />
        </Link>

        <ul className="hidden md:flex items-center gap-10">
          {navLinks.map((navLink, index) => (
            <li key={index}>
              <NavLink
                to={navLink.to}
                className={({isActive}) =>
                  `relative font-medium tracking-wide transition-colors duration-200 pb-1
                  ${isActive
                    ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary"
                    : "text-gray-500 hover:text-gray-900 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
                  }`
                }
              >
                {navLink.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <button className="hidden md:block px-6 py-2.5 rounded-lg bg-primary text-white font-semibold tracking-wide cursor-pointer hover:bg-[#f37f21] hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-0.5 transition-all duration-200">
          Get A Free Estimate
        </button>

        <button className="md:hidden text-gray-600 cursor-pointer p-1" onClick={() => setOpen(!open)}>
          {open ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>

      </div>

      {open && (
        <div className="md:hidden flex flex-col items-center gap-5 px-8 py-6 border-t border-gray-100 bg-white">
          {navLinks.map((navLink, index) => (
            <NavLink
              key={index}
              to={navLink.to}
              onClick={() => setOpen(false)}
              className={({isActive}) =>
                `text-sm font-medium tracking-wide transition-colors duration-200
                ${isActive ? "text-primary" : "text-gray-500 hover:text-gray-900"}`
              }
            >
              {navLink.label}
            </NavLink>
          ))}
          <button className="w-full mt-2 px-6 py-3 rounded-lg bg-primary text-white text-sm font-semibold tracking-wide cursor-pointer hover:bg-[#f37f21] transition-all duration-200">
            Get A Free Estimate
          </button>
        </div>
      )}

    </nav>
  );
}

export default Navbar;