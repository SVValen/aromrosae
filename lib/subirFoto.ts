// Achica la foto en el navegador antes de subirla: las fotos del celular pesan varios MB
// y Vercel corta los requests de más de 4.5MB.
async function achicar(archivo: File, ladoMax = 1600): Promise<Blob> {
  const bitmap = await createImageBitmap(archivo)
  const escala = Math.min(1, ladoMax / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * escala)
  canvas.height = Math.round(bitmap.height * escala)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  return new Promise((resolve, reject) =>
    canvas.toBlob(b => (b ? resolve(b) : reject(new Error('No se pudo procesar la foto'))), 'image/jpeg', 0.85),
  )
}

export async function subirFoto(archivo: File, carpeta: 'productos' | 'negocio' = 'productos'): Promise<string> {
  let blob: Blob = archivo
  try {
    blob = await achicar(archivo)
  } catch {
    // Si el navegador no puede leerla (por ejemplo HEIC en Chrome), se intenta subir tal cual.
  }
  const form = new FormData()
  form.append('foto', blob, 'foto.jpg')
  form.append('carpeta', carpeta)
  const res = await fetch('/api/admin/fotos', { method: 'POST', body: form })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(json.error ?? 'No se pudo subir la foto')
  return json.url
}
