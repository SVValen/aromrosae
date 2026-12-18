import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProductoPublico } from '@/lib/datos'
import { formatoPrecio } from '@/lib/formato'
import { Galeria } from '../../_componentes/Galeria'
import { Comprar } from '../../_componentes/Comprar'

export const revalidate = 300

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const p = await getProductoPublico(id)
  if (!p) return { title: 'Vela no encontrada' }
  const descripcion = p.descripcion ?? `${p.nombre} · ${formatoPrecio(p.precio)}`
  return {
    title: p.nombre,
    description: descripcion,
    openGraph: { title: p.nombre, description: descripcion, images: p.fotos_urls.slice(0, 1) },
  }
}

export default async function PaginaProducto({ params }: Props) {
  const { id } = await params
  const p = await getProductoPublico(id)
  if (!p) notFound()

  return (
    <div className="py-6">
      <Link href="/" className="text-sm text-gris hover:text-rosa">← Volver al catálogo</Link>
      <div className="mt-4 grid gap-8 md:grid-cols-2">
        <Galeria fotos={p.fotos_urls} nombre={p.nombre} />
        <div>
          {p.categoria && <p className="text-sm uppercase tracking-widest text-rosa">{p.categoria}</p>}
          <h1 className="mt-1 font-serif text-4xl font-semibold">{p.nombre}</h1>
          <p className="mt-2 text-2xl text-rosa">{formatoPrecio(p.precio)}</p>
          <p className={`mt-2 text-sm font-semibold ${p.stock > 0 ? 'text-wa' : 'text-gris'}`}>
            {p.stock === 0 ? 'Sin stock por ahora' : p.stock <= 3 ? `¡Quedan ${p.stock}!` : 'Disponible'}
          </p>
          {p.descripcion && <p className="mt-5 whitespace-pre-line text-lg leading-relaxed">{p.descripcion}</p>}
          <Comprar producto={p} />
        </div>
      </div>
    </div>
  )
}
