import Link from 'next/link'
import { getNegocio } from '@/lib/datos'
import { waConsulta } from '@/lib/whatsapp'
import { usuarioInstagram } from '@/lib/formato'
import { PedidoProvider } from './_componentes/PedidoProvider'
import { IconoWhatsApp } from './_componentes/IconoWhatsApp'

export default async function CatalogoLayout({ children }: { children: React.ReactNode }) {
  const negocio = await getNegocio()
  const urlWa = waConsulta(negocio.whatsapp, negocio.nombre)
  const instagram = usuarioInstagram(negocio.instagram)

  return (
    <PedidoProvider negocio={negocio}>
      <header className="sticky top-0 z-20 border-b border-arena bg-crema/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <Link href="/" className="flex items-center gap-3">
            {negocio.logo_url ? (
              <img src={negocio.logo_url} alt="" className="h-11 w-11 rounded-full object-cover" />
            ) : (
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-rosa-suave font-serif text-xl font-bold text-rosa">
                {negocio.nombre.charAt(0)}
              </span>
            )}
            <span className="font-serif text-2xl font-semibold tracking-wide">{negocio.nombre}</span>
          </Link>
          {urlWa && (
            <a href={urlWa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-wa px-4 py-2 text-sm font-semibold text-white">
              <IconoWhatsApp className="h-4 w-4" /> <span className="hidden sm:inline">Escribinos</span>
            </a>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-28">{children}</main>

      <footer className="border-t border-arena bg-arena/40">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-8 text-center text-sm text-gris">
          <p className="font-serif text-xl text-cacao">{negocio.nombre}</p>
          {negocio.descripcion && <p>{negocio.descripcion}</p>}
          {(urlWa || instagram) && (
            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cacao">Contacto</p>
              <div className="flex flex-wrap justify-center gap-3">
                {urlWa && (
                  <a href={urlWa} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-cacao shadow-sm hover:text-rosa">
                    <IconoWhatsApp className="h-4 w-4 text-wa" /> WhatsApp
                  </a>
                )}
                {instagram && (
                  <a href={`https://instagram.com/${instagram}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-white px-4 py-2 font-semibold text-cacao shadow-sm hover:text-rosa">
                    <svg viewBox="0 0 24 24" className="h-4 w-4 text-rosa" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" /></svg>
                    Instagram
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </footer>
    </PedidoProvider>
  )
}
