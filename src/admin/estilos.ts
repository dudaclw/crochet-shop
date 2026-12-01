// Mesmo visual da loja (Header/Home): pílulas em vinho, bordas em vinho claro.
export const campo =
  "w-full rounded-token-md border border-wine-100 bg-white px-4 py-2.5 text-base font-normal text-ink focus:border-wine-500 focus:outline-none";

// links do header (loja e admin): ativo preenchido em vinho claro, os outros só ganham fundo no hover
export const linkClasses = ({ isActive }: { isActive: boolean }) =>
  `rounded-full px-4 py-2 text-[15px] font-semibold toque ${
    isActive ? "bg-wine-50 text-wine-700" : "text-ink hover:bg-wine-50/70 hover:text-wine-700 active:bg-wine-50"
  }`;

export const titulo = "text-3xl font-semibold text-wine-900";

export const botao =
  "inline-flex items-center justify-center rounded-full bg-wine-700 px-7 py-3 font-semibold text-white shadow-token-soft hover:bg-wine-900 disabled:opacity-50 active:bg-wine-900 toque";

// contorno de 2px + py-2.5 = mesma altura do `botao`
export const botaoContorno =
  "inline-flex items-center justify-center rounded-full border-2 border-wine-700 px-7 py-2.5 font-semibold text-wine-700 hover:bg-wine-50 active:bg-wine-50 toque";

export const botaoMini =
  "rounded-full bg-white px-4 py-2 ring-1 ring-wine-100 hover:bg-wine-50 hover:text-wine-700 disabled:opacity-40 active:bg-wine-50 toque";
