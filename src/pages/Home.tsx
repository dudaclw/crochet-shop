import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ProductCard } from "../components/ProductCard";
import { useProdutos } from "../lib/useProdutos";
import { Carregando } from "../components/Carregando";
import { config } from "../data/config";
import { lerCarrossel, type FotoCarrossel } from "../lib/vitrine";
import { linkWhatsappConversa } from "../lib/whatsapp";

// Última leitura nesta aba: voltar pra Home mostra as fotos na hora.
let ultimasFotos: FotoCarrossel[] | null = null;
const INTERVALO_MS = 5000;

// enquanto o carrossel do admin não carrega (ou se falhar), a colagem usa fotos do próprio catálogo
const FOTOS_RESERVA: FotoCarrossel[] = [
  { url: "/produtos/gatinho-touca-morango-branco.webp", foco: 50 },
  { url: "/produtos/buque-de-tulipas-croche.webp", foco: 50 },
];
const FOTO_CARTAO_PEQUENO = "/produtos/amigurumi-coelho-laco-preto.webp";

/**
 * Fotos do topo, editadas em /admin/carrossel. Trocam sozinhas com fade;
 * para quem prefere menos movimento, só pelos pontinhos.
 */
function CarrosselHero() {
  const [lidas, setFotos] = useState(ultimasFotos ?? []);
  const fotos = lidas.length > 0 ? lidas : FOTOS_RESERVA;
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    // sem fotos (erro de rede) ficam as de reserva
    lerCarrossel().then((lidas) => {
      ultimasFotos = lidas;
      setFotos(lidas);
    }, () => {});
  }, []);

  useEffect(() => {
    if (pausado || fotos.length < 2) return;
    const id = setInterval(() => setAtual((i) => (i + 1) % fotos.length), INTERVALO_MS);
    return () => clearInterval(id);
  }, [pausado, atual, fotos.length]); // atual: clicar num pontinho reinicia a contagem

  // a lista pode encolher (leitura nova após o cache): mantém o índice dentro dela
  const visivel = atual % Math.max(fotos.length, 1);

  return (
    <>
      {/* fotos ilustrativas: decorativas (alt vazio) */}
      {fotos.map(({ url, foco }, i) => (
        <img
          key={url}
          src={url}
          alt=""
          fetchPriority={i === 0 ? "high" : "low"}
          decoding="async"
          style={{ objectPosition: `${foco}% 50%` }}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
            i === visivel ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      {fotos.length > 1 && (
        <div className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 flex items-center rounded-full bg-black/25 backdrop-blur">
          {fotos.map((foto, i) => (
            <button
              key={foto.url}
              type="button"
              onClick={() => setAtual(i)}
              aria-label={`Mostrar foto ${i + 1} de ${fotos.length}`}
              aria-current={i === visivel}
              className="flex h-9 w-7 items-center justify-center toque"
            >
              <span
                className={`h-2 rounded-full bg-white transition-all ${i === visivel ? "w-5" : "w-2 opacity-60"}`}
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPausado((p) => !p)}
            aria-label={pausado ? "Retomar troca automática das fotos" : "Pausar troca automática das fotos"}
            className="flex h-9 w-9 items-center justify-center rounded-full text-white active:bg-white/20 toque"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-3.5 w-3.5">
              {pausado ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3v14H7zM14 5h3v14h-3z" />}
            </svg>
          </button>
        </div>
      )}
    </>
  );
}

function Brilho({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={`fill-current ${className}`}>
      <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
    </svg>
  );
}

/** selo redondo com texto em volta, girando devagar (parado pra quem pede menos movimento) */
function SeloGirando({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-center justify-center rounded-full bg-wine-700 text-white shadow-token-soft ${className}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full motion-safe:animate-[girar_18s_linear_infinite]">
        <defs>
          <path id="selo-circulo" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1-72 0" />
        </defs>
        <text className="fill-current text-[10.5px] font-bold tracking-[0.18em] uppercase">
          <textPath href="#selo-circulo">feito à mão · com carinho · </textPath>
        </text>
      </svg>
      <span className="text-2xl leading-none text-rose-300">♥</span>
    </div>
  );
}

const beneficios = [
  { icone: "🧶", texto: "Feito à mão, ponto a ponto" },
  { icone: "📦", texto: "Pronta entrega e sob encomenda" },
  { icone: "💬", texto: "Combinamos pelo WhatsApp" },
  { icone: "🎀", texto: "Personalizo cor e tamanho" },
];

/** faixa vinho com borda de cima ondulada, logo abaixo do hero */
function FaixaBeneficios() {
  return (
    <div className="relative bg-wine-700 text-wine-50">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -top-3 h-3 bg-wine-700 [mask:radial-gradient(circle_at_12px_100%,#000_11.5px,transparent_12px)_0_0/24px_100%_repeat-x]"
      />
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-x-4 gap-y-3 px-5 py-5 text-sm font-semibold md:flex md:justify-between md:py-6">
        {beneficios.map(({ icone, texto }) => (
          <li key={texto} className="flex items-center gap-2.5">
            <span aria-hidden="true" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 text-base">
              {icone}
            </span>
            {texto}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Home() {
  const { produtos, erro, recarregar } = useProdutos();
  const destaques = (produtos ?? []).filter((p) => !p.vendido).slice(0, 4);

  return (
    <div className="flex flex-col gap-14 pb-14 md:gap-20 md:pb-20">
      <title>{`${config.nomeAtelie} — crochê feito à mão`}</title>
      <div>
        <section className="relative overflow-hidden">
          {/* manchas suaves de fundo, como papel de presente */}
          <div aria-hidden="true" className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-wine-100/60 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rose-100/70 blur-3xl" />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pt-10 pb-16 md:grid-cols-[1.05fr_1fr] md:gap-10 md:pt-16 md:pb-24">
            <div className="flex flex-col items-start gap-5 md:gap-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-wine-700 shadow-token-soft ring-1 ring-wine-100">
                <Brilho className="h-3 w-3 text-wine-500" />
                Pronta entrega e sob encomenda
              </span>

              <h1 className="text-balance text-4xl leading-[1.08] font-semibold text-wine-900 sm:text-5xl md:text-6xl">
                Cada peça nasce com{" "}
                {/* vírgula colada na palavra: senão ela quebra sozinha pra linha de baixo */}
                <span className="whitespace-nowrap">
                <span className="relative inline-block">
                  tempo
                  {/* risco à mão embaixo da palavra */}
                  <svg
                    viewBox="0 0 200 20"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute -bottom-2 left-0 h-3 w-full text-rose-500 md:-bottom-3 md:h-4"
                  >
                    <path d="M3 14C50 5 120 3 197 9" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
                  </svg>
                </span>
                ,
                </span>{" "}
                ponto a ponto
              </h1>

              <p className="max-w-xl text-base text-ink-soft md:text-lg">
                Faço crochê pensando em quem vai usar — mantas pra esquentar o inverno, bolsas
                pro dia a dia, amigurumis pra presentear. Aqui você encontra o que já está
                pronto e também combina comigo peças feitas especialmente pra você.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/catalogo"
                  className="inline-flex items-center justify-center rounded-full bg-wine-700 px-7 py-3.5 font-semibold text-white shadow-token-soft hover:bg-wine-900 active:bg-wine-900 toque"
                >
                  Ver o que tem no ateliê
                </Link>
                <a
                  href={linkWhatsappConversa()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border-2 border-wine-700 px-7 py-3 font-semibold text-wine-700 hover:bg-wine-50 active:bg-wine-50 toque"
                >
                  Encomendar uma peça
                </a>
              </div>

              <p className="flex items-center gap-2 text-sm text-ink-soft">
                <span aria-hidden="true" className="text-rose-500">♥</span>
                Feito à mão pela Mia, em pequenos lotes
              </p>
            </div>

            {/* colagem: cartão grande com o carrossel, cartão pequeno inclinado, selo girando e brilhinhos */}
            <div className="relative mx-auto w-full max-w-[17rem] sm:max-w-sm md:max-w-none">
              <Brilho className="absolute -top-4 left-2 h-6 w-6 text-rose-500 md:-left-6" />
              <Brilho className="absolute top-1/2 -right-2 h-4 w-4 text-wine-300 md:-right-5" />

              <div className="relative aspect-[4/5] rotate-2 overflow-hidden rounded-[2rem] border-[6px] border-white bg-wine-100 shadow-[0_24px_48px_-20px_rgba(58,18,22,0.45)] md:ml-10">
                <CarrosselHero />
              </div>

              <div className="absolute -bottom-8 -left-2 w-[42%] -rotate-6 overflow-hidden rounded-2xl border-[5px] border-white bg-wine-100 shadow-[0_18px_36px_-16px_rgba(58,18,22,0.5)] md:-left-4">
                <img src={FOTO_CARTAO_PEQUENO} alt="" decoding="async" className="aspect-square w-full object-cover" />
              </div>

              <SeloGirando className="absolute -top-6 -right-3 h-24 w-24 md:-top-8 md:-right-6 md:h-28 md:w-28" />
            </div>
          </div>
        </section>

        <FaixaBeneficios />
      </div>

      <section id="destaques" className="mx-auto flex w-full max-w-6xl scroll-mt-24 flex-col gap-6 px-5">
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl text-ink">Um pouquinho do que eu faço</h2>
          <p className="text-ink-soft">
            Peças prontas pra levar já e peças sob encomenda, combinadas com calma.
          </p>
        </div>
        {!produtos ? (
          <Carregando erro={erro} tentarDeNovo={recarregar} />
        ) : destaques.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-6 md:grid-cols-4">
            {destaques.map((produto) => (
              <ProductCard key={produto.id} produto={produto} />
            ))}
          </div>
        ) : (
          <p className="rounded-token-md bg-linen px-6 py-10 text-center text-ink-soft">
            As peças de pronta entrega saíram todas! Dá uma olhada no catálogo ou me chama pra encomendar.
          </p>
        )}
        <Link to="/catalogo" className="group w-fit py-2 font-semibold text-wine-700 hover:underline active:underline toque">
          Ver catálogo completo{" "}
          <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </section>
    </div>
  );
}
