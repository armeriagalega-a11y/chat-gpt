import { useState, useRef, useEffect } from "react";

const navbarEntries = [
  { label: "Inicio", href: "/" },
  {
    label: "Outlet",
    href: "/outlet",
    children: [
      { label: "Rifles", href: "/outlet#outlet-rifles" },
      { label: "Escopetas", href: "/outlet#outlet-escopetas" },
      { label: "Pistolas", href: "/outlet#outlet-pistolas" },
      { label: "Otros", href: "/outlet#outlet-otros" },
    ],
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [outletOpen, setOutletOpen] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  // Cierra el navbar si haces click fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
        setOutletOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  // Maneja clic en "Outlet"
  const handleOutletClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setOutletOpen(!outletOpen);
  };

  return (
    <>
      {/* Overlay detrás del navbar */}
      {open && (
        <div
          className="fixed inset-0 z-30"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <nav
        ref={sidebarRef}
        className={`fixed right-0 top-0 h-dvh w-[80vw] max-w-sm bg-[var(--color-secondary)] shadow-lg p-4 flex flex-col gap-4 transition-transform duration-300 z-40 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Botón siempre visible al borde */}
        <button
          onClick={() => setOpen(!open)}
          className="absolute -left-14 top-4 bg-[var(--color-secondary)] p-2 rounded-xl flex flex-col items-center gap-1"
        >
          <img
            src="/favicon.svg"
            alt="toggle"
            className={`w-10 h-10 transition-transform duration-200 ${
              open ? "rotate-180" : ""
            } hover:scale-110`}
          />
          <span className="text-white font-bold text-sm">MENÚ</span>
        </button>

        {/* Lista principal */}
        <ul className="h-100 flex flex-col justify-center gap-6 text-lg mt-10">
          {navbarEntries.map((entry) => (
            <li key={entry.href}>
              {entry.label === "Outlet" ? (
                <>
                  {/* Outlet con flecha blanca (más pequeña) */}
                  <button
                    onClick={handleOutletClick}
                    className="w-full flex items-center justify-between text-4xl font-bold text-[var(--color-primary)] hover:text-white transition-colors cursor-pointer"
                  >
                    {entry.label}
                    <span
                      className={`text-white text-4xl leading-none transition-transform duration-300 ${
                        outletOpen ? "rotate-90" : "rotate-0"
                      }`}
                    >
                      ❯
                    </span>
                  </button>

                  {/* Subcategorías (solo si está abierto) */}
                  {outletOpen && entry.children && (
                    <ul className="mt-2 ml-6 flex flex-col gap-2">
                      {entry.children.map((child) => (
                        <li key={child.href}>
                          <a
                            href={child.href}
                            className="text-lg font-semibold text-white/90 hover:text-white transition-colors"
                            onClick={() => setOpen(false)}
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                // Los demás enlaces (Inicio, etc.)
                <a
                  href={entry.href}
                  className="text-4xl font-bold text-[var(--color-primary)] hover:text-white transition-colors"
                  onClick={() => setOpen(false)}
                >
                  {entry.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
