/** Mostrado enquanto `useProdutos` não tem a lista: "carregando" ou erro com botão de tentar de novo. */
export function Carregando({ erro, tentarDeNovo }: { erro: boolean; tentarDeNovo: () => void }) {
  return (
    <div role="status" className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-5 py-20 text-center text-ink-soft motion-safe:animate-aparecer">
      {erro ? (
        <>
          <p>Não consegui carregar as peças agora. Confere sua internet e tenta de novo?</p>
          <button
            type="button"
            onClick={tentarDeNovo}
            className="rounded-full bg-wine-700 px-6 py-2.5 font-semibold text-white shadow-token-soft hover:bg-wine-900 active:bg-wine-900 toque"
          >
            Tentar de novo
          </button>
        </>
      ) : (
        <p>Carregando…</p>
      )}
    </div>
  );
}
