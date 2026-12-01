import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { config } from "../data/config";
import { linkWhatsappConversa } from "../lib/whatsapp";

const links = [
  { to: "/", label: "Início" },
  { to: "/catalogo", label: "Catálogo" },
  { to: "/sobre", label: "Sobre" },
];

// pílula: ativo fica preenchido em vinho claro, os outros só ganham fundo no hover
const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2 text-[15px] font-semibold toque ${
    isActive ? "bg-wine-50 text-wine-700" : "text-ink hover:bg-wine-50/70 hover:text-wine-700 active:bg-wine-50"
  }`;

// faixa do topo: corre devagar (marquee); repetida 2x pra emenda não aparecer
const avisos = [
  "Feito à mão, em pequenos lotes",
  "Pronta entrega e sob encomenda",
  "Combinamos tudo pelo WhatsApp",
  "Peças personalizadas do seu jeito",
];

function Brilho({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`h-2.5 w-2.5 fill-current ${className}`}>
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
    </svg>
  );
}

function IconeWhatsapp({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-current ${className}`}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
    </svg>
  );
}

// as 3 listrinhas viram um X: as de fora giram até o meio, a do meio encolhe e some
const listra = "h-0.5 w-6 rounded-full bg-ink transition duration-300 ease-out motion-reduce:transition-none";

export function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    if (!menuAberto) return;
    const fecharNoEsc = (e: KeyboardEvent) => e.key === "Escape" && setMenuAberto(false);
    addEventListener("keydown", fecharNoEsc);
    return () => removeEventListener("keydown", fecharNoEsc);
  }, [menuAberto]);

  return (
    <>
      {/* fora do header fixo: no celular a faixa some ao rolar e sobra mais tela pro conteúdo */}
      <div className="overflow-hidden bg-wine-900 py-2 text-xs font-semibold tracking-wide text-wine-50">
        <div className="flex w-max motion-safe:animate-[faixa_40s_linear_infinite]">
          {[0, 1].map((copia) => (
            <ul key={copia} aria-hidden={copia === 1} className="flex shrink-0 items-center">
              {[...avisos, ...avisos].map((aviso, i) => (
                <li key={i} className="flex items-center gap-6 pr-6">
                  <Brilho className="text-wine-300" />
                  {aviso}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-wine-100/70 bg-linen/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2.5 md:py-3.5">
          <NavLink
            to="/"
            className="flex items-center gap-3 toque"
            onClick={() => setMenuAberto(false)}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-wine-50 ring-1 ring-wine-100">
              <img src={config.logoPlaceholder} alt="" className="h-9 w-9" />
            </span>
            <span className="font-display text-xl font-semibold tracking-tight text-wine-900">
              {config.nomeAtelie}
            </span>
          </NavLink>

          <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === "/"} className={linkClasses}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <a
            href={linkWhatsappConversa()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-full bg-wine-700 px-5 py-2.5 text-[15px] font-semibold text-white shadow-token-soft hover:bg-wine-900 active:bg-wine-900 toque md:inline-flex"
          >
            <IconeWhatsapp className="h-4 w-4" />
            Encomendar
          </a>

          <button
            type="button"
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            aria-controls="menu-celular"
            onClick={() => setMenuAberto((aberto) => !aberto)}
            className="flex h-12 w-12 flex-col items-center justify-center gap-1.5 rounded-full active:bg-wine-50 toque md:hidden"
          >
            <span className={`${listra} ${menuAberto ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`${listra} ${menuAberto ? "scale-x-0 opacity-0" : ""}`} />
            <span className={`${listra} ${menuAberto ? "-translate-y-2 -rotate-45" : ""}`} />
          </button>
        </div>

        {/* sempre no DOM para animar: a altura vai de 0 ao conteúdo (grid 0fr → 1fr); fechado fica inert */}
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none md:hidden ${
            menuAberto ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <nav
            id="menu-celular"
            aria-label="Principal"
            inert={!menuAberto}
            className="flex min-h-0 flex-col gap-1 overflow-hidden px-5"
          >
            <div className="mb-2 border-t border-line" />
            {links.map((link, i) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setMenuAberto(false)}
                // links entram um após o outro ao abrir
                style={{ transitionDelay: menuAberto ? `${60 + i * 50}ms` : "0ms" }}
                className={({ isActive }) =>
                  `rounded-full px-4 py-3 text-base font-semibold transition duration-300 ease-out motion-reduce:transition-none active:bg-wine-50 ${
                    menuAberto ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                  } ${isActive ? "bg-wine-50 text-wine-700" : "text-ink"}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <a
              href={linkWhatsappConversa()}
              target="_blank"
              rel="noopener noreferrer"
              style={{ transitionDelay: menuAberto ? `${60 + links.length * 50}ms` : "0ms" }}
              className={`mb-4 inline-flex items-center justify-center gap-2 rounded-full bg-wine-700 px-5 py-3 font-semibold text-white transition duration-300 ease-out motion-reduce:transition-none active:bg-wine-900 ${
                menuAberto ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
              }`}
            >
              <IconeWhatsapp className="h-4 w-4" />
              Encomendar pelo WhatsApp
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
