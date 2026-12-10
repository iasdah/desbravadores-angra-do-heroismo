import { describe, expect, test } from 'bun:test'
import { normalizarAlcunha } from './alcunha'

describe('normalizarAlcunha', () => {
  test('aceita alcunhas normais e recusa links, símbolos e tamanhos fora do limite', () => {
    expect(normalizarAlcunha('  João   Leão ')).toBe('João Leão')
    expect(normalizarAlcunha("Ana_D'Ávila-2")).toBe("Ana_D'Ávila-2")
    expect(normalizarAlcunha('A')).toBeNull()
    expect(normalizarAlcunha('x'.repeat(21))).toBeNull()
    expect(normalizarAlcunha('www.site.com/abc')).toBeNull()
    expect(normalizarAlcunha('<script>')).toBeNull()
    expect(normalizarAlcunha('---')).toBeNull()
    expect(normalizarAlcunha(42)).toBeNull()
  })
})
