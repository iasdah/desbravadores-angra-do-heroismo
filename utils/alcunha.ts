// Alcunhas dos convidados sem conta (jogos ao vivo, ex.: VanaCoro).

export const ALCUNHA_MIN = 2
export const ALCUNHA_MAX = 20

/** Alcunha limpa (espaços colapsados) ou null se não for aceite. */
export function normalizarAlcunha(nome: unknown): string | null {
  if (typeof nome !== 'string') return null
  const limpo = nome.normalize('NFC').replace(/\s+/g, ' ').trim()
  if (limpo.length < ALCUNHA_MIN || limpo.length > ALCUNHA_MAX) return null
  // Letras (com acentos), números, espaço e . _ ' - — nada de links nem símbolos.
  if (!/^[\p{L}\p{N} ._'-]+$/u.test(limpo)) return null
  if (!/[\p{L}\p{N}]/u.test(limpo)) return null
  return limpo
}
