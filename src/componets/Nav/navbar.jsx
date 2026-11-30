// components/Navbar/navbar.jsx
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import "./navbar.css";
import CTA from "@/componets/CTA/cta";

function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <div className="container">
      <nav className="navbar">
        <Link href="/" className="logo" onClick={closeMenu}>
          <Image src="/icons/Logo.svg" alt="ERGO27 Logo" width={48} height={48} />
        </Link>

        <div className="nav-right">
          <Link href="/login" className="lock" onClick={closeMenu} aria-label="Log ind">
            <Image src="/icons/Locked.svg" alt="" width={22} height={24} />
          </Link>

          <button className="burger" onClick={() => setOpen(!open)} aria-label={open ? "Luk menu" : "Åbn menu"} aria-expanded={open}>
            <span className={open ? "bar bar1 open" : "bar bar1"} />
            <span className={open ? "bar bar2 open" : "bar bar2"} />
            <span className={open ? "bar bar3 open" : "bar bar3"} />
          </button>

          <ul className={open ? "nav-links show" : "nav-links"}>
            <li>
              <Link href="/program" onClick={closeMenu}>
                Program
              </Link>
            </li>
            <li>
              <Link href="/mit-program" onClick={closeMenu}>
                Mit program
              </Link>
            </li>
            <li>
              <Link href="/kort" onClick={closeMenu}>
                Kort
              </Link>
            </li>

            <li>
              <CTA text="Login" variant="primary" href="/login" />
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
