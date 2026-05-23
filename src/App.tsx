import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock, Instagram, MapPin, Navigation, Sparkles } from 'lucide-react';
import { CakeCanvas } from './components/CakeCanvas';
import { ConfigPanel } from './components/ConfigPanel';

const gallery = [
  { title: 'Delicados', image: '/assets/bolo-delicados.png', tags: ['Flores', 'Perolas', 'Acabamento suave'] },
  { title: 'Aniversario', image: '/assets/bolo-aniversario.png', tags: ['Tema', 'Cores vivas', 'Topo especial'] },
  { title: 'Casamento', image: '/assets/bolo-casamento.png', tags: ['Andares', 'Orquideas', 'Elegante'] },
  { title: 'Pool Party', image: '/assets/bolo-pool-party.png', tags: ['Verão', 'Tropical', 'Cores vibrantes'] },
  { title: 'Games', image: '/assets/bolo-games.png', tags: ['Personagens', 'Blocos', 'Infantil'] },
  { title: 'Cha Revelacao', image: '/assets/bolo-cha-revelacao.png', tags: ['Ursinho', 'Rosa', 'Balões'] },
];

const stats = [
  ['900+', 'bolos entregues'],
];

const chefSlides = [
  {
    name: 'Fabiana',
    role: 'Confeiteira da FB',
    image: '/assets/confeiteira-fabiana-01.jpeg',
    text: 'Apaixonada por confeitaria e delicada em cada acabamento, Fabiana transforma ideias em bolos que carregam afeto, beleza e alegria.',
    signature: 'Afeto em cada detalhe',
  },
  {
    name: 'Fabiana',
    role: 'Bolos personalizados',
    image: '/assets/confeiteira-fabiana-02.jpeg',
    text: 'Seu maior prazer e ver a alegria dos clientes quando um bolo ganha vida: do tema escolhido ao ultimo detalhe do topo.',
    signature: 'Bolos com alegria',
  },
];

const bakeryAddress = 'Rua Joana Angelica, 123, Candeias - BA';
const bakeryDestination = encodeURIComponent(bakeryAddress);
const bakeryMapsUrl = 'https://maps.app.goo.gl/WYmQDimWpsPAeu968';
const bakeryMapEmbed = `https://www.google.com/maps?q=${bakeryDestination}&output=embed`;

export function App() {
  const [activeChef, setActiveChef] = useState(0);
  const [routeUrl, setRouteUrl] = useState(bakeryMapsUrl);
  const [routeStatus, setRouteStatus] = useState('rota pronta pelo Maps');

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveChef((current) => (current + 1) % chefSlides.length);
    }, 5200);

    return () => window.clearInterval(intervalId);
  }, []);

  const selectedChef = chefSlides[activeChef];

  const createRouteFromHere = () => {
    if (!navigator.geolocation) {
      setRouteStatus('geolocalizacao indisponivel neste navegador');
      return;
    }

    setRouteStatus('localizando voce...');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const origin = `${position.coords.latitude},${position.coords.longitude}`;
        setRouteUrl(`https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${bakeryDestination}`);
        setRouteStatus('rota criada a partir da sua localizacao');
      },
      () => {
        setRouteStatus('nao foi possivel acessar sua localizacao');
        setRouteUrl(bakeryMapsUrl);
      },
      { enableHighAccuracy: true, timeout: 9000 },
    );
  };

  return (
    <main className="min-h-screen bg-[#FFF7F8] text-[#333333]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/45 bg-white/72 px-4 shadow-[0_10px_35px_rgba(111,36,41,0.08)] backdrop-blur-xl">
        <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4">
          <a href="#inicio" className="flex min-w-0 items-center gap-3">
            <img src="/assets/logo_fb.png" alt="FB Confeitaria" className="h-12 w-auto max-w-[220px] object-contain sm:h-14" />
          </a>
          <div className="hidden items-center gap-1 text-sm font-bold text-[#6F2429]/82 md:flex">
            <a href="#bolos" className="rounded-full px-3.5 py-2 transition hover:bg-white/70 hover:text-[#7B1E2B]">Galeria</a>
            <a href="#sobre" className="rounded-full px-3.5 py-2 transition hover:bg-white/70 hover:text-[#7B1E2B]">Nossas confeiteiras</a>
            <a href="#configurador" className="rounded-full bg-[#FF8FA1] px-5 py-2.5 text-white shadow-[0_10px_22px_rgba(255,143,161,0.26)] transition hover:bg-[#F8A0A5]">
              Monte seu bolo
            </a>
            <a href="#localizacao" className="rounded-full px-3.5 py-2 transition hover:bg-white/70 hover:text-[#7B1E2B]">Localizacao</a>
          </div>
          <a
            href="#configurador"
            className="inline-flex rounded-full bg-[#FF8FA1] px-4 py-2 text-sm font-black text-white shadow-[0_10px_22px_rgba(255,143,161,0.26)] transition hover:bg-[#F8A0A5] md:hidden"
          >
            Monte seu bolo
          </a>
        </nav>
      </header>

      <section id="inicio" className="relative min-h-[92vh] overflow-hidden">
        <img
          src="/assets/hero-cake.png"
          alt="Bolo personalizado premium da FB Confeitaria"
          className="absolute inset-0 h-full w-full scale-105 object-cover transition duration-[1400ms] ease-out hover:scale-100"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(35,20,15,0.84)_0%,rgba(35,20,15,0.58)_42%,rgba(35,20,15,0.08)_100%)]" />
        <div className="absolute left-[8%] top-[24%] hidden h-24 w-24 rounded-full border border-white/25 bg-white/10 backdrop-blur-md lg:block" />
        <div className="absolute bottom-[18%] right-[10%] hidden rounded-[8px] border border-white/25 bg-white/13 p-4 text-white shadow-soft backdrop-blur-lg lg:block">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f5b6c6]">feito sob medida</p>
          <p className="mt-1 text-2xl font-black">tema + sabor + topo</p>
        </div>

        <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-7xl items-end px-5 pb-16 pt-32 lg:px-8">
          <div className="max-w-2xl text-white">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-2 text-sm font-bold backdrop-blur-md">
              <Sparkles size={16} />
              bolos autorais para momentos grandes
            </p>
            <h1 className="text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl">FB Confeitaria</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/86">
              Criamos bolos personalizados com acabamento sofisticado, sabores memoraveis e uma experiencia visual pensada para cada celebracao.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#configurador" className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#f5b6c6] px-6 font-bold text-[#2c1b16] transition hover:-translate-y-0.5 hover:bg-[#ffd0dc]">
                Montar meu bolo
                <ArrowRight size={18} />
              </a>
              <a href="#bolos" className="inline-flex h-12 items-center justify-center rounded-[8px] border border-white/35 px-6 font-bold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/12">
                Ver bolos feitos
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#ead8c8] bg-[#2c1b16] px-5 py-6 text-white lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          {stats.map(([value, label]) => (
            <div key={label} className="flex items-center gap-4">
              <strong className="text-3xl text-[#f5b6c6]">{value}</strong>
              <span className="text-sm font-semibold uppercase tracking-[0.16em] text-white/65">{label}</span>
            </div>
          ))}
          <p className="max-w-2xl text-lg font-bold leading-8 text-white">
            A satisfacao do cliente e a nossa prioridade.
          </p>
        </div>
      </section>

      <section id="bolos" className="overflow-hidden py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#be3455]">Bolos ja feitos</p>
              <h2 className="mt-3 max-w-3xl text-4xl font-black leading-tight text-[#35241d] lg:text-5xl">Acabamentos que parecem fotografia de revista, mas chegam na sua mesa.</h2>
            </div>
            <p className="max-w-sm text-[#6f5a50]">Cada bolo nasce de uma combinacao entre briefing, sabor e desenho visual. O resultado e bonito antes do primeiro corte.</p>
          </div>

        </div>

        <div className="relative mt-10 w-full overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#fffaf5] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#fffaf5] to-transparent" />
          <div className="cake-marquee flex w-max gap-5 px-5 lg:px-8">
            {[...gallery, ...gallery].map((item, index) => (
              <article key={`${item.title}-${index}`} className="group w-[min(78vw,360px)] shrink-0 overflow-hidden rounded-[8px] bg-white shadow-soft transition duration-500 hover:-translate-y-1">
                <div className="aspect-[4/5] overflow-hidden">
                  <img src={item.image} alt={item.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-black">{item.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-[#fff1f5] px-3 py-1 text-xs font-bold text-[#9b2945]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="sobre" className="bg-[#f3e5dd] px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0f766e]">Sobre a confeiteira</p>
              <h2 className="mt-3 max-w-4xl text-4xl font-black leading-tight lg:text-5xl">Fabiana cria bolos para celebrar historias.</h2>
            </div>
            <p className="max-w-sm leading-7 text-[#6f5a50]">Apaixonada e cuidadosa, ela acredita que cada bolo precisa emocionar antes mesmo do primeiro corte.</p>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.28fr_0.72fr]">
            <div className="relative min-h-[620px] overflow-hidden rounded-[8px] bg-[#2c1b16] shadow-soft sm:min-h-[720px] lg:min-h-[780px]">
              {chefSlides.map((slide, index) => (
                <img
                  key={slide.image}
                  src={slide.image}
                  alt={`${slide.name} - ${slide.role}`}
                  className={`absolute inset-0 h-full w-full object-cover object-center transition duration-700 ${
                    index === activeChef ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                  }`}
                />
              ))}
              <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(44,27,22,0.78)_0%,rgba(44,27,22,0.2)_52%,rgba(44,27,22,0.04)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#f5b6c6]">{selectedChef.role}</p>
                <h3 className="mt-2 text-4xl font-black">{selectedChef.name}</h3>
                <p className="mt-3 max-w-2xl leading-7 text-white/84">{selectedChef.text}</p>
              </div>
              <div className="absolute right-5 top-5 flex gap-2">
                <button
                  type="button"
                  title="Foto anterior"
                  onClick={() => setActiveChef((current) => (current - 1 + chefSlides.length) % chefSlides.length)}
                  className="grid h-10 w-10 place-items-center rounded-[8px] border border-white/35 bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  title="Proxima foto"
                  onClick={() => setActiveChef((current) => (current + 1) % chefSlides.length)}
                  className="grid h-10 w-10 place-items-center rounded-[8px] border border-white/35 bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-[8px] border border-[#ead8c8] bg-[#fffaf5] p-4 shadow-soft">
              <div className="border-b border-[#ead8c8] pb-4">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-[#be3455]">Fotos da Fabiana</p>
                <h3 className="mt-2 text-2xl font-black text-[#35241d]">Cuidado no acabamento, alegria na entrega.</h3>
                <p className="mt-3 text-sm font-semibold leading-6 text-[#6f5a50]">
                  Escolha uma foto para ver detalhes da confeiteira e dos bolos preparados no atelier.
                </p>
              </div>
              {chefSlides.map((slide, index) => (
                <button
                  key={`${slide.name}-${slide.image}`}
                  type="button"
                  onClick={() => setActiveChef(index)}
                  className={`group grid min-w-0 grid-cols-[96px_1fr] gap-4 rounded-[8px] border p-3 text-left transition ${
                    index === activeChef ? 'border-[#be3455] bg-white shadow-soft' : 'border-transparent bg-white/70 hover:border-[#d8b8aa] hover:bg-white'
                  }`}
                >
                  <img src={slide.image} alt="" className="h-28 w-24 rounded-[8px] object-cover object-center transition group-hover:scale-[1.03]" />
                  <span className="min-w-0 self-center">
                    <span className="block break-words text-lg font-black text-[#35241d]">{slide.name}</span>
                    <span className="mt-1 block text-sm font-bold text-[#be3455]">{slide.signature}</span>
                    <span className="mt-2 block break-words text-sm leading-6 text-[#6f5a50]">{slide.role}</span>
                  </span>
                </button>
              ))}
              <div className="mt-auto rounded-[8px] bg-white p-4 text-sm font-semibold leading-6 text-[#6f5a50]">
                "Meu maior prazer e ver um bolo sair do papel e virar alegria na mesa de cada cliente."
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="configurador" className="bg-[#fff7f0]">
        <div className="border-y border-[#ead8c8] px-5 py-12 text-center lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#be3455]">Experiencia interativa</p>
          <h2 className="mx-auto mt-3 max-w-4xl text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">Monte uma ideia de bolo em tempo real e veja o preco estimado na hora.</h2>
        </div>
        <div className="mx-auto grid max-w-7xl lg:grid-cols-[minmax(0,1fr)_minmax(380px,460px)]">
          <CakeCanvas />
          <ConfigPanel />
        </div>
      </section>

      <section id="localizacao" className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[8px] bg-[#2c1b16] text-white shadow-soft lg:grid-cols-[0.92fr_1.08fr]">
          <div className="p-8 lg:p-12">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f5b6c6]">Endereco real no Maps</p>
            <h2 className="mt-3 text-4xl font-black">Venha buscar seu bolo no atelier.</h2>
            <div className="mt-8 space-y-5 text-white/78">
              <p className="flex gap-3"><MapPin className="mt-1 shrink-0 text-[#8dd3c7]" size={20} /> {bakeryAddress}</p>
              <p className="flex gap-3"><Clock className="mt-1 shrink-0 text-[#8dd3c7]" size={20} /> Retiradas sob agendamento, com horario combinado no pedido</p>
              <p className="flex gap-3"><Instagram className="mt-1 shrink-0 text-[#8dd3c7]" size={20} /> @fbconfeitaria</p>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={createRouteFromHere}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#f5b6c6] px-4 font-bold text-[#2c1b16] transition hover:bg-[#ffd0dc]"
              >
                <Navigation size={18} />
                Tracar rota
              </button>
              <a
                href={bakeryMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-[8px] border border-white/30 px-4 font-bold text-white transition hover:bg-white/10"
              >
                Abrir no Maps
              </a>
            </div>
            {routeUrl !== bakeryMapsUrl && (
              <a
                href={routeUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex h-11 items-center justify-center rounded-[8px] bg-white px-4 text-sm font-black text-[#2c1b16] transition hover:bg-[#fff4ed]"
              >
                Abrir rota calculada
              </a>
            )}
            <p className="mt-3 text-sm font-semibold text-white/58">{routeStatus}</p>
            <p className="mt-6 max-w-md text-sm leading-7 text-white/62">
              O mapa abaixo usa a visualizacao real do Google Maps. A sua localizacao so e usada para montar a rota quando voce autorizar.
            </p>
          </div>
          <div className="min-h-[420px] bg-[#f3e5dd] p-5">
            <div className="relative h-full min-h-[380px] overflow-hidden rounded-[8px] bg-[#fffaf5] shadow-soft">
              <iframe
                title="Mapa da FB Confeitaria"
                src={bakeryMapEmbed}
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2c1b16]/78 via-[#2c1b16]/12 to-transparent p-5 pt-20">
                <div className="pointer-events-auto rounded-[8px] border border-white/25 bg-white/92 p-4 text-[#35241d] shadow-soft backdrop-blur-md">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#be3455]">destino confirmado</p>
                  <p className="mt-1 font-black">{bakeryAddress}</p>
                  <a
                    href={bakeryMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex h-10 items-center justify-center rounded-[8px] bg-[#2c1b16] px-4 text-sm font-bold text-white transition hover:bg-[#442920]"
                  >
                    Ver local no Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#ead8c8] bg-white/70 px-5 py-8 text-center text-sm font-semibold text-[#6f5a50] lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="font-black text-[#7B1E2B]">Sempre presente na sua comemoracao.</p>
          <a
            href="https://www.instagram.com/fbconfeitaria"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#FFD6DC] bg-white px-4 py-2 font-bold text-[#6F2429] transition hover:border-[#FF8FA1] hover:text-[#7B1E2B]"
          >
            <Instagram size={17} />
            @fbconfeitaria
          </a>
        </div>
      </footer>
    </main>
  );
}
