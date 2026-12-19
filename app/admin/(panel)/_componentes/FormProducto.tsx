'use client'

import { useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Producto } from '@/lib/types'
import { subirFoto } from '@/lib/subirFoto'
import { claveCategoria } from '@/lib/texto'

interface Props {
  producto?: Producto
  categorias: string[]
  // Todos los aromas que ya se usaron en alguna vela: una vela nueva arranca con todos.
  todosLosAromas: string[]
}

export function FormProducto({ producto, categorias, todosLosAromas }: Props) {
  const router = useRouter()
  const inputFotos = useRef<HTMLInputElement>(null)
  const [nombre, setNombre] = useState(producto?.nombre ?? '')
  const [descripcion, setDescripcion] = useState(producto?.descripcion ?? '')
  const [precio, setPrecio] = useState(producto?.precio?.toString() ?? '')
  const [stock, setStock] = useState(producto?.stock ?? 1)
  const [categoria, setCategoria] = useState(producto?.categoria ?? '')
  const [listaCategorias, setListaCategorias] = useState(categorias)
  const [creandoCategoria, setCreandoCategoria] = useState(false)
  const [categoriaNueva, setCategoriaNueva] = useState('')
  const [avisoCategoria, setAvisoCategoria] = useState('')
  const [aromas, setAromas] = useState<string[]>(producto?.aromas ?? todosLosAromas)
  const [aromaNuevo, setAromaNuevo] = useState('')
  const [fotos, setFotos] = useState<string[]>(producto?.fotos_urls ?? [])
  const [activo, setActivo] = useState(producto?.activo ?? true)
  const [destacado, setDestacado] = useState(producto?.destacado ?? false)
  const [subiendo, setSubiendo] = useState(0)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  async function elegirFotos(e: React.ChangeEvent<HTMLInputElement>) {
    const archivos = Array.from(e.target.files ?? [])
    e.target.value = ''
    setError('')
    setSubiendo(n => n + archivos.length)
    for (const archivo of archivos) {
      try {
        const url = await subirFoto(archivo)
        setFotos(f => [...f, url])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'No se pudo subir una foto')
      } finally {
        setSubiendo(n => n - 1)
      }
    }
  }

  function quitarFoto(url: string) {
    setFotos(f => f.filter(x => x !== url))
    // Si la foto no estaba guardada en el producto, se borra del storage ahora.
    if (!producto?.fotos_urls.includes(url)) {
      fetch('/api/admin/fotos', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) })
    }
  }

  function moverFoto(i: number) {
    // Pasa la foto elegida al primer lugar (es la que se ve en el catálogo).
    setFotos(f => [f[i], ...f.filter((_, j) => j !== i)])
  }

  function crearCategoria() {
    const nueva = categoriaNueva.trim().replace(/\s+/g, ' ')
    if (!nueva) return
    const existente = listaCategorias.find(c => claveCategoria(c) === claveCategoria(nueva))
    if (existente) {
      setCategoria(existente)
      setAvisoCategoria(`“${existente}” ya existía, así que la elegí.`)
    } else {
      const conMayuscula = nueva.charAt(0).toUpperCase() + nueva.slice(1)
      setListaCategorias(l => [...l, conMayuscula])
      setCategoria(conMayuscula)
      setAvisoCategoria('')
    }
    setCategoriaNueva('')
    setCreandoCategoria(false)
  }

  function agregarAroma() {
    const a = aromaNuevo.trim()
    if (a && !aromas.includes(a)) setAromas([...aromas, a])
    setAromaNuevo('')
  }

  async function guardar(e: React.FormEvent) {
    e.preventDefault()
    if (subiendo > 0) return
    setGuardando(true)
    setError('')
    const aromasFinal = aromaNuevo.trim() && !aromas.includes(aromaNuevo.trim()) ? [...aromas, aromaNuevo.trim()] : aromas
    const body = { nombre, descripcion, precio, stock, categoria, aromas: aromasFinal, fotos_urls: fotos, activo, destacado }
    const res = await fetch(producto ? `/api/admin/productos/${producto.id}` : '/api/admin/productos', {
      method: producto ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    if (!res.ok) {
      setError((await res.json().catch(() => ({}))).error ?? 'No se pudo guardar')
      setGuardando(false)
      return
    }
    if (producto) {
      // Las fotos que se sacaron del producto se borran del storage.
      for (const url of producto.fotos_urls.filter(u => !fotos.includes(u))) {
        fetch('/api/admin/fotos', { method: 'DELETE', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) })
      }
    }
    router.push('/admin')
    router.refresh()
  }

  async function borrar() {
    if (!producto) return
    if (!window.confirm(`¿Seguro que querés borrar "${producto.nombre}"? No se puede deshacer.`)) return
    setGuardando(true)
    const res = await fetch(`/api/admin/productos/${producto.id}`, { method: 'DELETE' })
    if (res.ok) {
      router.push('/admin')
      router.refresh()
    } else {
      setError('No se pudo borrar')
      setGuardando(false)
    }
  }

  return (
    <form onSubmit={guardar} className="space-y-6">
      <section className="space-y-3 rounded-3xl bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold">Fotos</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {fotos.map((url, i) => (
            <div key={url} className="relative aspect-square overflow-hidden rounded-xl bg-arena">
              <img src={url} alt="" className="h-full w-full object-cover" />
              {i === 0 ? (
                <span className="absolute left-1 top-1 rounded-full bg-rosa px-2 py-0.5 text-xs font-semibold text-white">Principal</span>
              ) : (
                <button type="button" onClick={() => moverFoto(i)} className="absolute left-1 top-1 rounded-full bg-white/90 px-2 py-0.5 text-xs font-semibold">
                  Hacer principal
                </button>
              )}
              <button
                type="button"
                onClick={() => quitarFoto(url)}
                className="absolute right-1 top-1 h-10 w-10 rounded-full bg-white/90 text-2xl leading-none"
                aria-label="Quitar foto"
              >
                ×
              </button>
            </div>
          ))}
          {Array.from({ length: subiendo }).map((_, i) => (
            <div key={`s${i}`} className="flex aspect-square animate-pulse items-center justify-center rounded-xl bg-arena text-sm text-gris">
              Subiendo…
            </div>
          ))}
          <button
            type="button"
            onClick={() => inputFotos.current?.click()}
            className="flex aspect-square flex-col items-center justify-center rounded-xl border-2 border-dashed border-rosa/50 text-rosa hover:bg-rosa-suave"
          >
            <span className="text-3xl">+</span>
            <span className="text-base font-semibold">Agregar fotos</span>
          </button>
        </div>
        <input ref={inputFotos} type="file" accept="image/*" multiple className="hidden" onChange={elegirFotos} />
      </section>

      <section className="space-y-4 rounded-3xl bg-white p-5 shadow-sm">
        <label className="block">
          <span className="mb-1 block font-semibold">Nombre de la vela *</span>
          <input className="campo" value={nombre} onChange={e => setNombre(e.target.value)} placeholder="Ej: Vela de soja en frasco" required />
        </label>
        <label className="block">
          <span className="mb-1 block font-semibold">Descripción</span>
          <textarea className="campo min-h-28" value={descripcion} onChange={e => setDescripcion(e.target.value)} placeholder="Tamaño, duración, materiales…" />
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block font-semibold">Precio ($)</span>
            <input className="campo" type="number" inputMode="decimal" min="0" step="any" value={precio} onChange={e => setPrecio(e.target.value)} placeholder="Vacío = “Consultar precio”" />
          </label>
          <div>
            <span className="mb-1 block font-semibold">¿Cuántas tenés?</span>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setStock(s => Math.max(0, s - 1))} className="h-14 w-14 rounded-full border-2 border-arena bg-crema text-3xl font-bold">−</button>
              <input className="campo w-24 text-center text-xl font-bold" type="number" inputMode="numeric" min="0" value={stock} onChange={e => setStock(Math.max(0, parseInt(e.target.value) || 0))} />
              <button type="button" onClick={() => setStock(s => s + 1)} className="h-14 w-14 rounded-full border-2 border-arena bg-crema text-3xl font-bold">+</button>
            </div>
          </div>
        </div>
        <div>
          <span className="mb-1 block font-semibold">Categoría</span>
          <p className="mb-2 text-sm text-gris">Tocá una para elegirla.</p>
          <div className="flex flex-wrap gap-2">
            {listaCategorias.map(c => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setCategoria(categoria === c ? '' : c)
                  setAvisoCategoria('')
                }}
                className={`rounded-full px-5 py-2.5 text-lg font-semibold transition ${
                  categoria === c ? 'bg-rosa text-white' : 'border-2 border-arena bg-white hover:border-rosa'
                }`}
              >
                {categoria === c ? '✓ ' : ''}{c}
              </button>
            ))}
            {!creandoCategoria && (
              <button
                type="button"
                onClick={() => setCreandoCategoria(true)}
                className="rounded-full border-2 border-dashed border-rosa/60 px-5 py-2.5 text-lg font-semibold text-rosa"
              >
                ＋ Nueva categoría
              </button>
            )}
          </div>
          {creandoCategoria && (
            <div className="mt-3 flex gap-2">
              <input
                className="campo"
                value={categoriaNueva}
                autoFocus
                onChange={e => setCategoriaNueva(e.target.value)}
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault()
                    crearCategoria()
                  }
                }}
                placeholder="Ej: Velas en frasco"
              />
              <button type="button" onClick={crearCategoria} className="boton boton-rosa shrink-0">Crear</button>
            </div>
          )}
          {avisoCategoria && <p className="mt-2 font-semibold text-rosa-oscuro">{avisoCategoria}</p>}
        </div>
        <div>
          <span className="mb-1 block font-semibold">Aromas disponibles</span>
          <p className="mb-2 text-sm text-gris">
            {producto ? 'La gente elige el aroma cuando te pide.' : 'Ya vienen todos tus aromas cargados. Tocá la × para sacar los que esta vela no tenga.'}
          </p>
          <div className="mb-2 flex flex-wrap gap-2">
            {aromas.map(a => (
              <span key={a} className="flex items-center gap-1 rounded-full bg-rosa-suave py-1.5 pl-4 pr-1.5 text-lg font-semibold text-rosa-oscuro">
                {a}
                <button type="button" onClick={() => setAromas(aromas.filter(x => x !== a))} className="h-9 w-9 rounded-full bg-white/70 text-xl hover:bg-white" aria-label={`Quitar ${a}`}>×</button>
              </span>
            ))}
          </div>
          {todosLosAromas.some(a => !aromas.includes(a)) && (
            <button
              type="button"
              onClick={() => setAromas([...aromas, ...todosLosAromas.filter(a => !aromas.includes(a))])}
              className="mb-3 rounded-full border-2 border-rosa px-4 py-2 text-base font-semibold text-rosa"
            >
              Agregar todos mis aromas
            </button>
          )}
          <div className="flex gap-2">
            <input
              className="campo"
              value={aromaNuevo}
              onChange={e => setAromaNuevo(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  agregarAroma()
                }
              }}
              placeholder="Ej: Lavanda"
            />
            <button type="button" onClick={agregarAroma} className="boton boton-borde shrink-0">Agregar</button>
          </div>
        </div>
      </section>

      <section className="space-y-3 rounded-3xl bg-white p-5 shadow-sm">
        <label className="flex items-center gap-3 text-lg">
          <input type="checkbox" checked={activo} onChange={e => setActivo(e.target.checked)} className="h-8 w-8 accent-rosa" />
          Mostrar en el catálogo
        </label>
        <label className="flex items-center gap-3 text-lg">
          <input type="checkbox" checked={destacado} onChange={e => setDestacado(e.target.checked)} className="h-8 w-8 accent-rosa" />
          Destacada (aparece primero)
        </label>
      </section>

      {error && <p className="rounded-xl bg-rosa-suave px-4 py-3 text-rosa-oscuro">{error}</p>}

      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
        {producto ? (
          <button type="button" onClick={borrar} disabled={guardando} className="boton text-rosa-oscuro hover:bg-rosa-suave">
            Borrar vela
          </button>
        ) : <span />}
        <button className="boton boton-rosa w-full text-xl sm:w-auto" disabled={guardando || subiendo > 0}>
          {subiendo > 0 ? 'Esperá, subiendo fotos…' : guardando ? 'Guardando…' : producto ? 'Guardar cambios' : 'Guardar vela'}
        </button>
      </div>
    </form>
  )
}
