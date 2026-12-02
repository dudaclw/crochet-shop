import { config } from "../data/config";

export function Sobre() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-10 px-5 py-10 md:flex-row md:items-start md:py-16">
      <title>{`Sobre — ${config.nomeAtelie}`}</title>
      <div className="flex flex-1 flex-col gap-4 text-left">
        <h1 className="text-3xl text-ink">Sobre o ateliê</h1>
        <p className="text-ink-soft">
          Comecei a fazer crochê ainda observando minha avó, sentada na varanda com um
          novelo no colo. Hoje é meu trabalho e meu jeito de desacelerar — escolho os fios
          com calma, combino as cores e boto a mão na massa em cada peça.
        </p>
        <p className="text-ink-soft">
          Gosto de pensar no crochê como uma conversa: você me conta o que precisa, eu
          conto o que dá pra fazer, e a gente vai combinando até chegar numa peça que faz
          sentido pra você. Por isso boa parte do que faço é sob encomenda — dá tempo de
          pensar em cada detalhe junto.
        </p>
        <p className="text-ink-soft">
          As peças de pronta entrega nascem nos intervalos, quando um fio ou uma cor me dá
          vontade de testar algo novo. Elas ficam no catálogo até encontrarem uma casa.
        </p>
      </div>

      {/* foto da Mia, a dona, usando um top dela: cartão inclinado como a colagem da Home */}
      <figure className="relative w-full max-w-[260px] md:mt-2 md:max-w-[320px]">
        <div className="rotate-2 overflow-hidden rounded-[2rem] border-[6px] border-white bg-wine-100 shadow-[0_24px_48px_-20px_rgba(58,18,22,0.45)]">
          <img
            src="/sobre/mia.webp"
            alt="Mia, dona do ateliê, usando um top de crochê turquesa com flor rosa feito por ela"
            width={800}
            height={1000}
            decoding="async"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
        <figcaption className="absolute -bottom-4 -left-3 -rotate-3 rounded-full bg-wine-700 px-4 py-2 text-sm font-semibold text-white shadow-token-soft">
          Oi, eu sou a Mia! <span aria-hidden="true">♥</span>
        </figcaption>
      </figure>
    </div>
  );
}
