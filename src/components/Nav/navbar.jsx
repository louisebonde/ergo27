// components/Navbar/navbar.jsx
"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import Image from "next/image";
import "./navbar.css";
import CTA from "@/components/CTA/cta";

function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const supabase = createClient();

    // Er der allerede et login, når siden åbner?
    supabase.auth.getSession().then(({ data }) => setIsLoggedIn(!!data.session));

    // Opdater, hvis man logger ind eller ud
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsLoggedIn(!!session);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  return (
    <div className="container navbar-container">
      <nav className="navbar">
        <Link href="/" className="logo" onClick={closeMenu}>
          <Image src="/icons/Logo.svg" alt="ERGO27 Logo" width={48} height={48} />
        </Link>

        <div className="nav-right">
          {isLoggedIn ? (
            <form action="/auth/signout" method="post" className="lock">
              <button type="submit" onClick={closeMenu} aria-label="Log ud">
                <Image src="/icons/Unlocked.svg" alt="" width={22} height={24} />
              </button>
            </form>
          ) : (
            <Link href="/login" className="lock" onClick={closeMenu} aria-label="Log ind">
              <Image src="/icons/Locked.svg" alt="" width={22} height={24} />
            </Link>
          )}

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
              {isLoggedIn ? (
                <form action="/auth/signout" method="post" onClick={closeMenu}>
                  <CTA text="Log ud" variant="primary" type="submit" />
                </form>
              ) : (
                <CTA text="Login" variant="primary" href="/login" onClick={closeMenu} />
              )}
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
