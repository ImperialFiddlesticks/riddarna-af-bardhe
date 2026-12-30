import { useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { NavButton } from "./NavButton";
import { Button } from "./Button";

// Dropdown menu (phones/tablets). It keeps "Hem"; the desktop menu bar
// relies on the clickable logo instead.
const NavItems = [
  { to: "/", label: "Hem" },
  { to: "/om-oss", label: "Om Oss" },
  { to: "/evenemang", label: "Evenemang" },
  { to: "/föreningen", label: "Föreningen" },
  { to: "/kalender", label: "Kalender" },
  { to: "/kontakt", label: "Kontakt" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // While the dropdown is open: Escape closes it (focus goes back to the
  // menu button), and so does a click or tap outside it
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header className="site-header sticky top-0 z-1000 w-full bg-chrome">
      <div className="flex h-18 md:h-22.5 items-center justify-between px-4 md:px-6">
        {/* Logo and name lead to the home page (replaces the "Hem" menu link) */}
        <Link
          to="/"
          aria-label="Riddarna af Bardhe, till startsidan"
          className="flex items-center gap-2 md:gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#cfd4da]"
        >
          <img
            alt=""
            src="/bardhelogo.png"
            className="h-10 md:h-14 lg:h-[75px] w-auto"
          />

          <span
            className="
                    font-['Cinzel'] text-xl md:text-2xl lg:text-[2rem]
                    bg-gradient-to-b from-[#505050] via-[#f3f2f2] to-[#707070]
                    bg-clip-text text-transparent
                    drop-shadow-sm
                    whitespace-nowrap"
          >
            Riddarna af Bardhe
          </span>
        </Link>
        <nav
          aria-label="Huvudmeny"
          className="hidden md:flex items-center gap-1 lg:gap-2"
        >
          <div className="text-base lg:text-[1.4rem]">
            <NavButton to="/om-oss">Om oss</NavButton>
            <NavButton to="/evenemang">Evenemang</NavButton>
            <NavButton to="/föreningen">Föreningen</NavButton>
            <NavButton to="/kalender">Kalender</NavButton>
            <NavButton to="/kontakt">Kontakt</NavButton>
          </div>
          <Button
            to="/föreningen"
            hash="medlemskap"
            variant="cta-light"
            arrow={false}
            className="btn-cta-compact nav-cta"
          >
            Bli medlem
          </Button>
        </nav>

        <div ref={menuRef} className="md:hidden relative">
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="
              rounded-lg
              px-3 py-2
              text-[#cfd4da]
              font-['Cormorant_SC']
              text-lg
              hover:brightness-110
              active:scale-[0.98]
              transition
            "
            aria-controls="mobilmeny"
            aria-expanded={open}
            aria-label="Meny"
          >
            <Menu className="size-7" aria-hidden="true" />
          </button>

          {open && (
            <nav
              id="mobilmeny"
              aria-label="Meny"
              className="absolute right-0 mt-2 w-48
                rounded-xl border border-black/10
                bg-[#f7ecd8]
                shadow-lg
                overflow-hidden
                z-1000"
            >
              {NavItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-3 text-[#242424]
                    font-['Cormorant_SC']
                    text-lg
                    hover:bg-black/5"
                >
                  {item.label}
                </Link>
              ))}
              <div className="p-3 border-t border-black/10">
                <Button
                  to="/föreningen"
                  hash="medlemskap"
                  variant="cta"
                  arrow={false}
                  className="btn-cta-compact w-full"
                  onClick={() => setOpen(false)}
                >
                  Bli medlem
                </Button>
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
