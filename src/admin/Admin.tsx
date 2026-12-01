import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Outlet, Route, Routes, useNavigate } from "react-router-dom";
import { authService } from "../lib/authService";
import { config } from "../data/config";
import { botaoMini, linkClasses } from "./estilos";
import { FormProduto } from "./FormProduto";
import { ListaProdutos } from "./ListaProdutos";
import { EditarCarrossel } from "./EditarCarrossel";
import { Login } from "./Login";

function RequireAdmin() {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState<boolean | null>(null);
  useEffect(() => {
    authService.ehAdmin().then(setAdmin, () => setAdmin(false));
    return authService.aoSair(() => setAdmin(false));
  }, []);
  if (admin === null) return null;
  if (!admin) return <Navigate to="/admin/login" replace />;

  return (
    <>
      {/* mesmo header da loja (claro, logo no círculo, links em pílula); no celular os links descem pra 2ª linha */}
      <header className="sticky top-0 z-40 border-b border-wine-100/70 bg-linen/95 backdrop-blur">
        <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-2.5 md:py-3.5">
          <Link to="/admin" className="flex items-center gap-3 toque">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-wine-50 ring-1 ring-wine-100">
              <img src={config.logoPlaceholder} alt="" className="h-9 w-9" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-xl font-semibold tracking-tight text-wine-900">{config.nomeAtelie}</span>
              <span className="text-xs font-semibold tracking-wide text-ink-soft uppercase">Painel do ateliê</span>
            </span>
          </Link>

          <nav aria-label="Admin" className="order-last flex w-full items-center gap-1 md:order-none md:w-auto">
            <NavLink to="/admin" end className={linkClasses}>
              Produtos
            </NavLink>
            <NavLink to="/admin/carrossel" className={linkClasses}>
              Carrossel
            </NavLink>
            <NavLink to="/" className={linkClasses}>
              Ver loja
            </NavLink>
          </nav>

          <button
            type="button"
            onClick={async () => {
              await authService.logout();
              navigate("/admin/login");
            }}
            className={`${botaoMini} text-sm font-semibold text-wine-700`}
          >
            Sair
          </button>
        </div>
      </header>
      <Outlet />
    </>
  );
}

function Shell() {
  return (
    <div className="min-h-svh bg-cream font-body text-ink">
      <meta name="robots" content="noindex" />
      <Outlet />
    </div>
  );
}

export default function Admin() {
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route path="login" element={<Login />} />
        <Route element={<RequireAdmin />}>
          <Route index element={<ListaProdutos />} />
          <Route path="novo" element={<FormProduto />} />
          <Route path="carrossel" element={<EditarCarrossel />} />
          <Route path=":id" element={<FormProduto />} />
        </Route>
      </Route>
    </Routes>
  );
}
