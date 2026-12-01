import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../lib/authService";
import { config } from "../data/config";
import { botao, campo, titulo } from "./estilos";

const mensagens = {
  invalido: "E-mail ou senha incorretos.",
  "sem-permissao": "Essa conta não tem acesso ao painel.",
  rede: "Não consegui falar com o servidor. Confira a internet e tente de novo.",
};

export function Login() {
  const navigate = useNavigate();
  const [erro, setErro] = useState<keyof typeof mensagens | null>(null);
  const [entrando, setEntrando] = useState(false);

  useEffect(() => {
    authService.ehAdmin().then((admin) => admin && navigate("/admin", { replace: true }));
  }, [navigate]);

  async function entrar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setEntrando(true);
    const resultado = await authService.login(String(f.get("email")), String(f.get("senha")));
    if (resultado === "ok") return navigate("/admin", { replace: true });
    setErro(resultado);
    setEntrando(false);
  }

  return (
    <div className="relative flex min-h-svh items-center justify-center overflow-hidden px-5 py-16">
      {/* mesmas manchas suaves do topo da Home */}
      <div aria-hidden="true" className="absolute -top-32 -right-24 h-96 w-96 rounded-full bg-wine-100/60 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rose-100/70 blur-3xl" />

    <form
      onSubmit={entrar}
      className="relative flex w-full max-w-sm flex-col gap-4 rounded-[2rem] bg-linen p-7 shadow-token-soft ring-1 ring-wine-100"
    >
      <div className="flex flex-col items-center gap-3 pb-2 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-wine-50 ring-1 ring-wine-100">
          <img src={config.logoPlaceholder} alt="" className="h-12 w-12" />
        </span>
        <span className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-wine-700 ring-1 ring-wine-100">
          {config.nomeAtelie}
        </span>
        <h1 className={titulo}>Entrar no admin</h1>
      </div>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        E-mail
        <input name="email" type="email" autoComplete="username" required className={campo} />
      </label>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Senha
        <input name="senha" type="password" autoComplete="current-password" required className={campo} />
      </label>
      {erro && (
        <p role="alert" className="text-sm text-rose-700">
          {mensagens[erro]}
        </p>
      )}
      <button disabled={entrando} className={`${botao} mt-2`}>
        {entrando ? "Entrando…" : "Entrar"}
      </button>
    </form>
    </div>
  );
}
