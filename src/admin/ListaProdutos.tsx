import { Link } from "react-router-dom";
import { Carregando } from "../components/Carregando";
import { TipoBadge } from "../components/TipoBadge";
import { produtosRepository } from "../lib/produtosRepository";
import { useProdutos } from "../lib/useProdutos";
import { botao, botaoMini, titulo } from "./estilos";
import { formatoPreco } from "../lib/preco";

export function ListaProdutos() {
  const { produtos, erro, recarregar } = useProdutos();

  async function excluir(id: string, nome: string) {
    if (!confirm(`Excluir "${nome}"? Isso apaga também as fotos e não dá pra desfazer.`)) return;
    try {
      await produtosRepository.excluir(id);
    } catch {
      alert("Não consegui excluir. Confira a internet ou saia e entre de novo.");
    }
    recarregar();
  }

  if (!produtos) return <Carregando erro={erro} tentarDeNovo={recarregar} />;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-5 py-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className={titulo}>Produtos</h1>
        <Link to="/admin/novo" className={botao}>
          + Novo produto
        </Link>
      </div>

      <ul className="flex flex-col gap-3">
        {produtos.map((p) => (
          <li
            key={p.id}
            className="flex flex-col gap-3 rounded-token-lg bg-linen p-3 shadow-token-soft ring-1 ring-wine-100 sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 items-center gap-3">
              <img src={p.imagens[0]} alt="" className="h-16 w-16 rounded-token-md object-cover ring-1 ring-wine-100" />
              <div className="flex flex-col gap-1">
                <span className="font-display text-lg font-semibold text-wine-900">{p.nome}</span>
                <span className="flex items-center gap-2 text-sm text-ink-soft">
                  <TipoBadge tipo={p.tipo} vendido={p.vendido} /> {formatoPreco.format(p.preco)}
                </span>
              </div>
            </div>
            <div className="flex gap-2 text-sm font-semibold">
              <Link
                to={`/admin/${p.id}`}
                className={`${botaoMini} flex-1 text-center sm:flex-none`}
              >
                Editar
              </Link>
              <button
                type="button"
                onClick={() => excluir(p.id, p.nome)}
                className="flex-1 rounded-full bg-white px-4 py-2 text-rose-700 ring-1 ring-wine-100 hover:bg-rose-50 sm:flex-none active:bg-rose-50 toque"
              >
                Excluir
              </button>
            </div>
          </li>
        ))}
        {produtos.length === 0 && <li className="text-ink-soft">Nenhum produto cadastrado.</li>}
      </ul>
    </div>
  );
}
