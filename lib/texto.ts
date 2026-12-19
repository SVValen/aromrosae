// Clave para comparar categorías parecidas: sin mayúsculas, tildes, espacios de más ni plural.
// "Decorativas", "decorativa " y "DECORATIVAS" dan la misma clave.
export function claveCategoria(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map(p => p.replace(/(es|s)$/, ''))
    .join(' ')
}
