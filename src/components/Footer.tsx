import { Link } from "react-router-dom";
import { config } from "../data/config";
import { linkWhatsappConversa } from "../lib/whatsapp";

const instagramLink = `https://instagram.com/${config.instagramHandle.replace("@", "")}`;

/* ícones de traço fino, na cor do texto */
const icone = "h-4 w-4 shrink-0";
const Icones = {
  balao: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true" className={icone}>
      <path d="M4 12a8 8 0 1 1 3.3 6.5L4 20l1.2-3.4A8 8 0 0 1 4 12z" />
    </svg>
  ),
  camera: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={icone}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
  relogio: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true" className={icone}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  ),
};

function Brilho({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-current ${className}`}>
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
    </svg>
  );
}

/** novelinho decorativo: bola com as voltas da linha e uma pontinha solta */
function Novelo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
      <circle cx="30" cy="30" r="24" className="fill-current" />
      <g fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-white/45">
        <path d="M10 22c10 4 30 4 42-6" />
        <path d="M7 32c14 5 34 4 46-8" />
        <path d="M12 44c12 2 28-2 38-14" />
      </g>
      <circle cx="30" cy="30" r="24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-wine-900" />
      <path d="M50 46c6 4 10 4 12 0s-4-6-6-2" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-wine-900" />
    </svg>
  );
}

const itemLink =
  "flex min-h-10 items-center gap-2.5 text-[15px] text-wine-50/85 hover:text-white active:text-white toque";

export function Footer() {
  return (
    <footer>
      {/* chamada final: faixa rosada com novelos e brilhinhos */}
      <section className="relative overflow-hidden bg-rose-100 px-5 pt-14 pb-20 text-center md:pt-16 md:pb-24">
        <Novelo className="absolute top-8 left-[6%] hidden h-14 w-14 -rotate-12 text-wine-500 sm:block" />
        <Novelo className="absolute right-[7%] bottom-16 h-10 w-10 rotate-12 text-rose-300 md:h-12 md:w-12" />
        <Brilho className="absolute top-10 right-[22%] h-5 w-5 text-wine-700" />
        <Brilho className="absolute bottom-14 left-[24%] h-3.5 w-3.5 text-white" />

        <div className="relative mx-auto flex max-w-xl flex-col items-center gap-3">
          <h2 className="text-balance text-3xl font-semibold text-wine-900 md:text-4xl">Tem uma peça na cabeça?</h2>
          <p className="text-ink-soft md:text-lg">
            Me conta a ideia pelo WhatsApp que a gente combina cor, tamanho e prazo.
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            <a
              href={linkWhatsappConversa()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-wine-900 px-7 py-3.5 font-semibold text-white shadow-token-soft hover:bg-wine-700 active:bg-wine-700 toque"
            >
              Chamar no WhatsApp
            </a>
            <Link
              to="/catalogo"
              className="inline-flex items-center justify-center rounded-full border-2 border-wine-900 px-7 py-3 font-semibold text-wine-900 hover:bg-white/50 active:bg-white/50 toque"
            >
              Ver catálogo
            </Link>
          </div>
        </div>
      </section>

      <div className="relative bg-wine-900 text-wine-50">
        {/* onda entre a faixa rosada e o rodapé escuro */}
        <svg
          viewBox="0 0 1440 48"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-x-0 -top-[47px] h-12 w-full fill-wine-900"
        >
          <path d="M0 48V22C240 2 480 0 720 14s480 30 720 4V48z" />
        </svg>

        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 pt-12 pb-8 md:pt-14">
          <p className="text-xs font-bold tracking-[0.2em] text-rose-300 uppercase">Fale comigo</p>
          <ul className="flex flex-col items-center sm:flex-row sm:gap-8">
            <li>
              <a href={linkWhatsappConversa()} target="_blank" rel="noopener noreferrer" className={itemLink}>
                {Icones.balao}WhatsApp
              </a>
            </li>
            <li>
              <a href={instagramLink} target="_blank" rel="noopener noreferrer" className={itemLink}>
                {Icones.camera}{config.instagramHandle}
              </a>
            </li>
            <li className="flex min-h-10 items-center gap-2.5 text-[15px] text-wine-50/60">
              {Icones.relogio}{config.horarioAtendimento}
            </li>
          </ul>
        </div>

        <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-white/10 px-5 py-5 text-xs text-wine-50/60 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} {config.nomeAtelie}. Feito à mão, com tempo.</span>
          <span>
            Site feito com <span className="text-rose-300">♥</span> e muito fio por @duarda12th
          </span>
        </div>
      </div>
    </footer>
  );
}
