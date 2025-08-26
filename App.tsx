import React, { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { MapPin, Bed, Bath, Ruler, Mail, Phone, PlayCircle, Star, Search, ChevronRight, Building2 } from 'lucide-react'

const sampleListings = [
  {
    id: 1,
    title: 'Residencia moderna con jardín y alberca',
    city: 'Zapopan, JAL',
    price: 16880000,
    beds: 4,
    baths: 4.5,
    area: 520,
    image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1800&auto=format&fit=crop',
  },
  {
    id: 2,
    title: 'Penthouse de lujo con vista panorámica',
    city: 'Guadalajara, JAL',
    price: 21900000,
    beds: 3,
    baths: 3.5,
    area: 360,
    image: 'https://images.unsplash.com/photo-1613977257593-642d2b1d5d11?q=80&w=1800&auto=format&fit=crop',
  },
  {
    id: 3,
    title: 'Casa contemporánea en coto premium',
    city: 'Tlajomulco, JAL',
    price: 12950000,
    beds: 4,
    baths: 4,
    area: 410,
    image: 'https://images.unsplash.com/photo-1606046604972-77cc76aee944?q=80&w=1800&auto=format&fit=crop',
  },
]

function currency(n: number) {
  return n.toLocaleString('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 })
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/80 border-b">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3">
          <img src="/logo.png" className="h-9 w-9 rounded-full ring-1 ring-white object-cover" alt="LB PROFIT 23"/>
          <span className="font-semibold tracking-wide text-slate-900">LB PROFIT 23</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm">
          <a href="#prop-search" className="hover:text-[color:var(--brand)]">Buscar</a>
          <a href="#featured" className="hover:text-[color:var(--brand)]">Destacados</a>
          <a href="#services" className="hover:text-[color:var(--brand)]">Servicios</a>
          <a href="#testimonials" className="hover:text-[color:var(--brand)]">Testimonios</a>
          <a href="#about" className="hover:text-[color:var(--brand)]">Nosotros</a>
          <a href="#blog" className="hover:text-[color:var(--brand)]">Blog</a>
        </nav>
        <div className="flex items-center gap-3">
          <Button>Vender propiedad</Button>
        </div>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="relative">
      <div
        className="relative h-[70vh] w-full overflow-hidden"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2400&auto=format&fit=crop')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/40 to-transparent" />
        <div className="relative z-10 h-full flex items-end pb-12">
          <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
            <Badge className="mb-4">Inmobiliaria premium</Badge>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold text-white leading-[1.1] max-w-3xl">
              Lujo, precisión y marketing que <span className="text-[color:var(--brand-light)]">sí vende</span>
            </h1>
            <p className="mt-4 text-slate-200 max-w-2xl text-lg">
              Compramos y vendemos inmuebles de alto perfil en Guadalajara y la ZMG con una estrategia digital integral.
            </p>
            <div className="mt-8" id="prop-search">
              <SearchBar />
            </div>
            <div className="mt-6 flex items-center gap-6 text-slate-200">
              <div className="flex items-center gap-2"><PlayCircle className="h-5 w-5"/> Tours en video</div>
              <div className="flex items-center gap-2"><Star className="h-5 w-5"/> Servicio 5⭐</div>
              <div className="flex items-center gap-2"><Building2 className="h-5 w-5"/> Comercial & Residencial</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SearchBar() {
  const [query, setQuery] = useState('')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')
  const [beds, setBeds] = useState('')
  const [type, setType] = useState('')

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    alert(`Buscar: ${query} | ${min}-${max} | recámaras: ${beds} | tipo: ${type}`)
  }

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-3 p-3 rounded-2xl bg-white/90 shadow-xl backdrop-blur">
      <div className="md:col-span-2 flex items-center gap-2">
        <Search className="h-5 w-5 text-[color:var(--brand)]" />
        <Input placeholder="Colonia / ciudad / código postal" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <Input placeholder="Precio mínimo" value={min} onChange={(e) => setMin(e.target.value)} />
      <Input placeholder="Precio máximo" value={max} onChange={(e) => setMax(e.target.value)} />
      <Input placeholder="Recámaras" value={beds} onChange={(e) => setBeds(e.target.value)} />
      <Input placeholder="Tipo (Casa, PH, Terreno, Comercial)" className="md:col-span-2" value={type} onChange={(e) => setType(e.target.value)} />
      <div className="md:col-span-3 flex justify-end">
        <Button className="h-11 px-8">Buscar propiedades</Button>
      </div>
    </form>
  )
}

function PropertyCard({ p }:{ p: typeof sampleListings[number] }) {
  return (
    <Card className="overflow-hidden group shadow-lg">
      <div className="relative">
        <img src={p.image} alt={p.title} className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"/>
        <div className="absolute top-4 left-4 rounded-full px-3 py-1 text-xs font-medium text-white bg-[color:var(--brand)]">Nuevo</div>
      </div>
      <CardHeader className="pb-0">
        <CardTitle className="text-xl">{currency(p.price)}</CardTitle>
        <p className="text-sm text-slate-500 flex items-center gap-2"><MapPin className="h-4 w-4"/>{p.city}</p>
      </CardHeader>
      <CardContent className="pt-4">
        <h3 className="font-medium text-slate-800 mb-2 line-clamp-2">{p.title}</h3>
        <div className="flex items-center gap-4 text-sm text-slate-600">
          <span className="flex items-center gap-1"><Bed className="h-4 w-4"/>{p.beds}</span>
          <span className="flex items-center gap-1"><Bath className="h-4 w-4"/>{p.baths}</span>
          <span className="flex items-center gap-1"><Ruler className="h-4 w-4"/>{p.area} m²</span>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between">
        <Button variant="outline" className="rounded-full">Detalles</Button>
        <Button className="rounded-full">Agendar visita</Button>
      </CardFooter>
    </Card>
  )
}

function Featured() {
  return (
    <section id="featured" className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="section-title">Propiedades destacadas</h2>
            <p className="text-slate-600 mt-2">Seleccionadas por su ubicación, diseño y potencial de plusvalía.</p>
          </div>
          <Button variant="ghost" className="flex items-center gap-1">Ver todas <ChevronRight className="h-4 w-4"/></Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {sampleListings.map(p => <PropertyCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="py-16 bg-[color:var(--accent)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <h2 className="section-title">Marketing de alto impacto</h2>
            <p className="mt-3 text-slate-700">Replicamos la fórmula de portales premium: producción audiovisual, campañas segmentadas y posicionamiento SEO/SEM que acelera la venta.</p>
            <ul className="mt-6 space-y-3 text-slate-700 list-disc pl-6">
              <li>Tours en video y fotografía editorial</li>
              <li>Publicidad en Meta y Google con audiencias lookalike</li>
              <li>Embudos de captación de leads y nurturing por email</li>
              <li>Open Houses privados y network de alto perfil</li>
            </ul>
          </div>
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            <div className="soft-card p-6">
              <h3 className="text-lg font-semibold">Estrategia para vender</h3>
              <p className="mt-2 text-slate-700">Valuación comparativa, home staging, storytelling del inmueble y calendario de lanzamiento omnicanal.</p>
            </div>
            <div className="soft-card p-6">
              <h3 className="text-lg font-semibold">Representación de compradores</h3>
              <p className="mt-2 text-slate-700">Búsqueda a la medida, negociación experta y due diligence documental.</p>
            </div>
            <div className="soft-card p-6">
              <h3 className="text-lg font-semibold">Inversión & comercial</h3>
              <p className="mt-2 text-slate-700">Locales, edificios y terrenos con análisis financiero y de mercado.</p>
            </div>
            <div className="soft-card p-6">
              <h3 className="text-lg font-semibold">Gestión integral</h3>
              <p className="mt-2 text-slate-700">Acompañamiento legal, notarial y post–venta con KPIs de servicio.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function PressAndSocial() {
  return (
    <section className="py-14 bg-white" id="press">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h3 className="text-center text-sm uppercase tracking-widest text-slate-500">Presencia en medios & redes</h3>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6 opacity-70">
          {Array.from({length:6}).map((_,i)=> (
            <div key={i} className="h-10 bg-slate-100 rounded-lg" />
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <Button variant="outline">Ver videos y recorridos</Button>
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-16 bg-[color:var(--accent)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="section-title text-center">Clientes que recomiendan</h2>
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {[1,2,3].map((n)=> (
            <div key={n} className="soft-card p-6">
              <p className="text-slate-700 italic">“Servicio excepcional, marketing impecable y negociación efectiva. Vendimos arriba del precio objetivo.”</p>
              <div className="mt-4 flex items-center gap-2 text-[color:var(--brand)]">
                {Array.from({length:5}).map((_,i)=> <Star key={i} className="h-4 w-4" />)}
              </div>
              <p className="mt-2 text-sm text-slate-500">— Propietario en Puerta de Hierro</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="section-title">LB PROFIT 23</h2>
          <p className="mt-3 text-slate-700">Somos una firma inmobiliaria enfocada en inmuebles de alto valor y experiencias de cliente memorables. Combinamos producción audiovisual, marketing de resultados y asesoría integral para maximizar el retorno de nuestros clientes.</p>
          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-50">
              <p className="text-3xl font-semibold text-[color:var(--brand)]">+10</p>
              <p className="text-sm text-slate-600">Años de experiencia</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50">
              <p className="text-3xl font-semibold text-[color:var(--brand)]">24h</p>
              <p className="text-sm text-slate-600">Tiempo promedio de respuesta</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50">
              <p className="text-3xl font-semibold text-[color:var(--brand)]">Top</p>
              <p className="text-sm text-slate-600">Producción audiovisual</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50">
              <p className="text-3xl font-semibold text-[color:var(--brand)]">360°</p>
              <p className="text-sm text-slate-600">Acompañamiento legal y notarial</p>
            </div>
          </div>
        </div>
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1501183638710-841dd1904471?q=80&w=2000&auto=format&fit=crop"
            className="w-full h-[420px] object-cover"
            alt="Equipo LB PROFIT 23"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-[color:var(--brand-light)] pointer-events-none" />
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="py-16 bg-[color:var(--brand)] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="section-title">¿Listo para vender o comprar?</h2>
          <p className="mt-3 text-white/80 max-w-xl">Cuéntanos sobre tu propiedad o lo que buscas. Un asesor se pondrá en contacto en menos de 24 horas.</p>
          <div className="mt-6 space-y-3 text-white/90">
            <p className="flex items-center gap-2"><Mail className="h-5 w-5"/> contacto@lbprofit23.com</p>
            <p className="flex items-center gap-2"><Phone className="h-5 w-5"/> +52 33 0000 0000</p>
          </div>
        </div>
        <form className="bg-white rounded-2xl p-6 shadow-xl text-slate-800">
          <div className="grid sm:grid-cols-2 gap-4">
            <Input placeholder="Nombre" />
            <Input type="email" placeholder="Email" />
            <Input placeholder="Teléfono" />
            <Input placeholder="Ciudad / Colonia" />
            <Textarea className="sm:col-span-2" placeholder="Cuéntanos qué necesitas (venta, compra, inversión)." />
          </div>
          <Button className="mt-4 w-full">Enviar</Button>
          <p className="mt-2 text-xs text-slate-500">Al enviar aceptas nuestra Política de Privacidad.</p>
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img src="/logo.png" className="h-8 w-8 rounded-full ring-1 ring-white/10 object-cover" />
            <span className="font-semibold tracking-wide text-white">LB PROFIT 23</span>
          </div>
          <p className="text-sm text-slate-400">Firma inmobiliaria enfocada en lujo y alto rendimiento. Guadalajara y ZMG.</p>
        </div>
        <div>
          <p className="font-semibold text-white">Explorar</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#prop-search" className="hover:text-white">Búsqueda</a></li>
            <li><a href="#featured" className="hover:text-white">Destacados</a></li>
            <li><a href="#services" className="hover:text-white">Servicios</a></li>
            <li><a href="#about" className="hover:text-white">Nosotros</a></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Recursos</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#blog" className="hover:text-white">Blog</a></li>
            <li><a href="#press" className="hover:text-white">Prensa</a></li>
            <li><a href="#contact" className="hover:text-white">Contacto</a></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-white">Legal</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Aviso de privacidad</a></li>
            <li><a href="#" className="hover:text-white">Términos de uso</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 text-xs text-slate-400 flex items-center justify-between">
          <p>© {new Date().getFullYear()} LB PROFIT 23. Todos los derechos reservados.</p>
          <p>Diseño adaptado e inspirado en portales inmobiliarios premium.</p>
        </div>
      </div>
    </footer>
  )
}

export default function App(){
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <Featured />
      <Services />
      <PressAndSocial />
      <Testimonials />
      <About />
      <Contact />
      <Footer />
      <section id="blog" className="hidden"></section>
    </main>
  )
}
