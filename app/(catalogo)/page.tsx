import { getNegocio, getProductosPublicos } from '@/lib/datos'
import { Catalogo } from './_componentes/Catalogo'

export const revalidate = 300

export default async function Inicio() {
  const [negocio, productos] = await Promise.all([getNegocio(), getProductosPublicos()])
  return (
    <>
      <section className="py-10 text-center sm:py-14">
        <p className="text-sm uppercase tracking-[0.3em] text-rosa">Hechas a mano</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">{negocio.nombre}</h1>
        {negocio.descripcion && <p className="mx-auto mt-3 max-w-xl text-lg text-gris">{negocio.descripcion}</p>}
      </section>
      <Catalogo productos={productos} />
    </>
  )
}
