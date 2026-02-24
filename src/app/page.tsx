"use client";

import Image from "next/image";
import { MessageCircle, MapPin, Beer, UtensilsCrossed, Music2, Clock, Map, Navigation, Star, Phone } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/5511999999999?text=Quero%20reservar%20pra%20hoje!";

export default function Home() {
    return (
        <>
            <Header />

            <main className="flex-col flex gap-24 pt-24 pb-24">
                <HeroSection />
                <HojeNoBalcao />
                <A_BoaDaCasa />
                <DestaqueCardapio />
                <AgendaDaSemana />
                <GaleriaRetratos />
                <QuemBebeuFalou />
                <ColaAi />
            </main>

            <Footer />
            <WhatsAppFloat />
        </>
    );
}

function Header() {
    return (
        <header className="fixed top-0 w-full z-50 bg-carvao/90 backdrop-blur-md border-b border-asfalto">
            {/* Microcopy Topbar */}
            <div className="bg-placa text-carvao text-xs font-bold text-center py-1.5 uppercase tracking-widest hidden sm:block">
                Hoje tem rodada? • Ao vivo: futebol • Petiscos de respeito
            </div>

            <div className="container mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
                <div className="font-serif font-black text-2xl tracking-tighter uppercase text-azulejo flex items-center gap-2">
                    <span className="text-pimenta">/</span>Boteco da Vila
                </div>

                <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold tracking-wide">
                    <a href="#cardapio" className="hover:text-placa transition-colors">Cardápio</a>
                    <a href="#agenda" className="hover:text-placa transition-colors">Eventos</a>
                    <a href="#galeria" className="hover:text-placa transition-colors">Galeria</a>
                    <a href="#chegar" className="hover:text-placa transition-colors">Como Chegar</a>
                </nav>

                <a
                    href={WHATSAPP_LINK}
                    target="_blank" rel="noopener noreferrer"
                    className="bg-azulejo text-carvao font-bold text-sm px-5 py-2 clip-card hover:bg-placa transition-colors"
                >
                    Reservar Mesa
                </a>
            </div>
        </header>
    );
}

function HeroSection() {
    return (
        <section className="container mx-auto px-4 md:px-8 mt-8 lg:mt-16 flex flex-col lg:flex-row gap-12 items-center">
            {/* Narrative Split - Left */}
            <div className="flex-1 space-y-8 relative z-10 w-full">
                <div className="inline-flex items-center gap-2 bg-asfalto px-3 py-1 text-xs font-bold text-placa tracking-wider uppercase border-l-2 border-placa">
                    <MapPin className="w-3.5 h-3.5" /> Vila Madalena - Original
                </div>

                <h1 className="text-5xl md:text-7xl font-serif font-black uppercase leading-[0.9] tracking-tighter text-azulejo">
                    Bar de <span className="text-pimenta italic block mt-1">S.P.</span> <span className="text-stroke-placa text-transparent">Do Jeito </span> Certo.
                </h1>

                <p className="text-lg md:text-xl text-azulejo/80 max-w-md font-medium">
                    Cerveja trincando. Porção pesada. Resenha de esquina. Do balcão pro brinde — vem pro rolê.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-pimenta text-azulejo font-bold px-8 py-4 clip-card flex items-center justify-center gap-2 hover:bg-red-700 transition-all">
                        <MessageCircle className="w-5 h-5" /> Reservar no WhatsApp
                    </a>
                    <a href="#cardapio" className="bg-asfalto border border-azulejo/20 text-azulejo font-bold px-8 py-4 clip-card flex items-center justify-center gap-2 hover:border-placa transition-all">
                        Ver Cardápio
                    </a>
                </div>

                {/* Badges Rápidos */}
                <div className="flex flex-wrap gap-4 pt-6 border-t border-asfalto text-sm font-semibold text-azulejo/60">
                    <div className="flex items-center gap-1"><Beer className="w-4 h-4 text-placa" /> Chopp Gelado</div>
                    <div className="flex items-center gap-1"><UtensilsCrossed className="w-4 h-4 text-pimenta" /> Porções de Respeito</div>
                    <div className="flex items-center gap-1"><Music2 className="w-4 h-4 text-garrafa" /> Sambas & Resenhas</div>
                </div>
            </div>

            {/* Visual Split - Right */}
            <div className="flex-1 relative w-full h-[500px] lg:h-[600px] clip-card bg-asfalto overflow-hidden group">
                {/* Placeholder para foto realista de bar */}
                <div className="absolute inset-0 bg-carvao/40 group-hover:bg-transparent transition-all duration-700 z-10"></div>
                <img
                    src="/hero_boteco.png"
                    alt="Mesa de bar em São Paulo com copos americanos e garrafas"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 origin-center filter grayscale contrast-125 group-hover:grayscale-0"
                />
                <div className="absolute bottom-6 right-6 z-20 bg-placa text-carvao p-4 clip-card transform rotate-2 max-w-[200px] shadow-2xl">
                    <p className="font-serif font-black text-lg leading-tight">Aqui é bar de verdade, sem frescura.</p>
                </div>
            </div>
        </section>
    );
}

function HojeNoBalcao() {
    return (
        <div className="container mx-auto px-4 md:px-8">
            <div className="bg-asfalto border-l-4 border-placa flex flex-col md:flex-row items-center justify-between p-6 gap-6 relative overflow-hidden">
                <div className="absolute -right-4 -top-4 opacity-5 pointer-events-none">
                    <Clock className="w-40 h-40" />
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="bg-carvao p-3 text-placa rounded-sm">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">Agora no Balcão:</h3>
                        <p className="text-azulejo/60 text-sm">Quarta, 20:00 - Quase lotando</p>
                    </div>
                </div>

                <div className="hidden md:block w-px h-12 bg-azulejo/10"></div>

                <div className="w-full md:w-auto">
                    <h3 className="font-bold text-placa">Promo do Dia</h3>
                    <p className="font-serif italic text-xl">Dose Dupla de Caipirinha até 21h</p>
                </div>

                <div className="hidden md:block w-px h-12 bg-azulejo/10"></div>

                <div className="w-full md:w-auto">
                    <h3 className="font-bold text-garrafa">Som da casa</h3>
                    <p className="font-serif italic text-xl">Samba Raiz com Xande R.</p>
                </div>
            </div>
        </div>
    );
}

function A_BoaDaCasa() {
    const cards = [
        { icon: <UtensilsCrossed />, title: "Porções Clássicas", desc: "Do bolinho de carne ao torresmo pururuca, tudo feito no capricho pra acompanhar o chopp." },
        { icon: <Beer />, title: "Cerveja que Trinca", desc: "Copo americano suado, garrafa de 600ml ou chopp tirado na pressão perfeita." },
        { icon: <Music2 />, title: "Resenha & Som", desc: "Pagodinho de leve, roda de samba ou aquele DJ de fim de semana pra animar o rolê." }
    ];

    return (
        <section className="container mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-3 gap-6">
                {cards.map((c, i) => (
                    <div key={i} className="bg-asfalto/50 p-8 border border-azulejo/5 hover:border-placa/50 transition-colors clip-card group">
                        <div className="text-placa mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform">{c.icon}</div>
                        <h3 className="text-2xl font-serif font-black mb-3">{c.title}</h3>
                        <p className="text-azulejo/60">{c.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

function DestaqueCardapio() {
    const itens = [
        { name: "Porção Boteco da Vila", desc: "Nosso carro-chefe com carne seca, mandioca e queijo coalho.", price: "R$ 68" },
        { name: "Torresmo de Rolo", desc: "Pururuca perfeita em fatias pra dividir (ou não).", price: "R$ 54" },
        { name: "Frango a Passarinho", desc: "Bem alho, bem frito, clássico imbatível.", price: "R$ 48" },
        { name: "Calabresa Acebolada", desc: "Acompanha pão francês fresquinho.", price: "R$ 45" },
        { name: "Pastelzinho Sortido", desc: "Carne, queijo e palmito (12 unidades).", price: "R$ 42" },
        { name: "Chopp Brahma 300ml", desc: "Colarinho cremoso, estalando de gelado.", price: "R$ 12" },
    ];

    return (
        <section id="cardapio" className="bg-asfalto py-20 relative w-full">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
            <div className="container mx-auto px-4 md:px-8 relative z-10">

                <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
                    <div className="max-w-xl">
                        <h2 className="text-sm font-bold text-pimenta uppercase tracking-widest mb-4">— Direto do Fogo & Balcão</h2>
                        <h3 className="text-5xl font-serif font-black uppercase text-azulejo">O melhor para o seu copo.</h3>
                    </div>
                    <button className="border-b-2 border-placa pb-1 font-bold text-placa hover:text-azulejo hover:border-azulejo transition-colors text-sm uppercase tracking-widest">
                        Baixar Cardápio Completo
                    </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
                    {itens.map((item, i) => (
                        <div key={i} className="group relative">
                            <div className="flex justify-between items-baseline mb-2 border-b border-azulejo/10 border-dashed pb-2">
                                <h4 className="font-bold text-lg group-hover:text-placa transition-colors tracking-tight uppercase">{item.name}</h4>
                                <span className="font-serif font-bold text-pimenta whitespace-nowrap pl-4">{item.price}</span>
                            </div>
                            <p className="text-sm text-azulejo/50 line-clamp-2 italic">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function AgendaDaSemana() {
    const dias = [
        { dia: "QUA", evento: "Quarta do Futebol", tag: "Cerveja + Resenha" },
        { dia: "SEX", evento: "Esquenta Paulista", tag: "DJ & Caipirinha em dobro até 20h" },
        { dia: "SAB", evento: "Feijoada com Samba", tag: "Roda ao vivo a partir das 14h" },
    ];

    return (
        <section id="agenda" className="container mx-auto px-4 md:px-8">
            <div className="border border-azulejo/10 p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                    <Star className="w-64 h-64 animate-pulse duration-1000" />
                </div>

                <h2 className="text-sm font-bold text-placa uppercase tracking-widest mb-4">— A Semana no Boteco da Vila</h2>
                <h3 className="text-4xl md:text-5xl font-serif font-black uppercase mb-12">Agenda do Rolê</h3>

                <div className="flex flex-col md:flex-row gap-8">
                    {dias.map((d, i) => (
                        <div key={i} className="flex-1 bg-asfalto p-6 clip-card hover:bg-[#1f252e] transition-colors">
                            <div className="text-5xl font-serif font-black text-carvao text-stroke-placa mb-4">{d.dia}</div>
                            <h4 className="font-bold text-xl mb-2">{d.evento}</h4>
                            <p className="text-azulejo/60 text-sm font-mono border-l-2 border-pimenta pl-3">{d.tag}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function GaleriaRetratos() {
    const images = [
        {
            src: "https://images.unsplash.com/photo-1574966739982-2b672d1e9262?auto=format&fit=crop&q=80",
            label: "Nossas Porções"
        },
        {
            src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80",
            label: "O Espaço"
        },
        {
            src: "https://images.unsplash.com/photo-1624552184280-9e9631bbeee9?auto=format&fit=crop&q=80",
            label: "Ceva Trincando"
        },
        {
            src: "https://images.unsplash.com/photo-1532634896-26909d0d4b89?auto=format&fit=crop&q=80",
            label: "Vibe de Balcão"
        },
    ];

    return (
        <section id="galeria" className="w-full bg-carvao py-20">
            <div className="container mx-auto px-4 md:px-8 mb-12 flex flex-col items-center text-center">
                <span className="text-pimenta font-bold tracking-[0.3em] uppercase text-xs mb-4">A Lente do Boteco</span>
                <h3 className="text-5xl md:text-7xl font-serif font-black uppercase mb-4 leading-none italic">
                    Retratos de Resenha
                </h3>
                <div className="w-24 h-1 bg-placa mb-12"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 h-auto md:h-[600px] w-full gap-2 px-2">
                {images.map((img, i) => (
                    <div key={i} className="relative group h-[400px] md:h-full overflow-hidden clip-card cursor-crosshair">
                        <img
                            src={img.src}
                            alt={img.label}
                            className="absolute inset-0 w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 ease-in-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-carvao/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                        <div className="absolute bottom-6 left-6 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                            <p className="text-placa font-bold tracking-widest uppercase text-xs mb-1">0{i + 1} // Estética</p>
                            <h4 className="text-azulejo font-serif font-black text-2xl uppercase italic">{img.label}</h4>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

function QuemBebeuFalou() {
    return (
        <section className="container mx-auto px-4 md:px-8 text-center max-w-4xl py-24">
            <Music2 className="w-8 h-8 mx-auto text-placa mb-6" />
            <h3 className="text-3xl md:text-5xl font-serif font-black uppercase mb-12 italic leading-tight">
                "O verdadeiro suco de São Paulo. Chopp sempre estupidamente gelado e o bolinho de carne é covardia."
            </h3>

            <div className="flex flex-col items-center justify-center gap-4">
                <div className="flex gap-1 text-placa">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} fill="#FFC400" className="w-5 h-5" />)}
                </div>
                <p className="font-bold text-lg">João Paulo Ferreira / <span className="text-azulejo/50 font-normal">Guia Local Google</span></p>
                <p className="text-sm border border-azulejo/20 px-4 py-1 rounded-full text-azulejo/60 mt-2 italic font-serif">Nota: 4.9/5 em 850 avaliações</p>
            </div>
        </section>
    );
}

function ColaAi() {
    return (
        <section id="chegar" className="border-t border-b border-asfalto py-24 bg-carvao relative overflow-hidden">
            <div className="absolute left-0 top-0 w-full h-full opacity-[0.03] pointer-events-none">
                <div className="text-[200px] font-black font-serif uppercase rotate-[-20deg] translate-y-20 translate-x-[-10%] whitespace-nowrap">VILA MADALENA</div>
            </div>

            <div className="container mx-auto px-4 md:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="flex-1 space-y-10">
                        <div className="space-y-4">
                            <h2 className="text-sm font-bold text-placa uppercase tracking-[0.4em] mb-4">— Cola Aí</h2>
                            <h3 className="text-6xl md:text-7xl font-serif font-black uppercase leading-[0.8]">Onde a <span className="text-pimenta italic">Mágica</span> Acontece</h3>
                        </div>

                        <div className="space-y-8 text-lg font-medium text-azulejo/80">
                            <div className="flex items-start gap-5">
                                <MapPin className="text-pimenta shrink-0 w-6 h-6 mt-1" />
                                <div>
                                    <span className="text-xl font-bold block mb-1">R. Wisard, Vila Madalena</span>
                                    <span className="text-sm text-azulejo/40 uppercase tracking-widest">São Paulo, SP • CEP 05434-001</span>
                                </div>
                            </div>
                            <div className="h-px w-24 bg-placa/30"></div>
                            <div className="flex items-start gap-5">
                                <Clock className="text-garrafa shrink-0 w-6 h-6 mt-1" />
                                <div>
                                    <span className="text-xl font-bold block mb-1">Horário de Resenha</span>
                                    <span className="text-sm text-azulejo/40 uppercase tracking-widest">Ter a Sex: 17h às 00h • Sáb e Dom: 13h às 23h</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 pt-6">
                            <a
                                href="https://maps.app.goo.gl/VRYYgG7T1tU6Y8Uv7"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 bg-azulejo text-carvao font-bold text-center py-5 clip-card hover:bg-placa transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
                            >
                                <Navigation className="w-4 h-4" /> Abrir no Google Maps
                            </a>
                            <button
                                onClick={() => navigator.clipboard.writeText("R. Wisard, Vila Madalena, São Paulo - SP")}
                                className="flex-1 border border-azulejo/30 font-bold text-center py-5 clip-card hover:bg-asfalto transition-all uppercase tracking-widest text-sm"
                            >
                                Copiar Endereço
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 w-full h-[500px] bg-asfalto clip-card border border-azulejo/10 overflow-hidden relative shadow-2xl group">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14629.566355418933!2d-46.6975549!3d-23.5543477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5796f634861b%3A0xe536d6a2f3922c07!2sVila%20Madalena%2C%20S%C3%A3o%20Paulo%20-%20State%20of%20S%C3%A3o%20Paulo!5e0!3m2!1sen!2sbr!4v1710000000000!5m2!1sen!2sbr"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(100%) contrast(1.2) invert(90%)' }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="group-hover:filter-none transition-all duration-700"
                        />
                        <div className="absolute top-4 left-4 bg-carvao/80 backdrop-blur-sm text-[10px] font-bold text-placa px-2 py-1 uppercase tracking-widest border border-placa/20 pointer-events-none">
                            Live Map // Vila Mada
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function Footer() {
    return (
        <footer className="bg-carvao pt-16 pb-8 border-t border-pimenta">
            <div className="container mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left">
                    <div className="font-serif font-black text-3xl uppercase text-azulejo">
                        <span className="text-pimenta">/</span>Boteco da Vila
                    </div>
                    <div className="text-xs text-azulejo/30">
                        © {new Date().getFullYear()} Bar Paulista. Resenha garantida.
                    </div>
                </div>

                <div className="flex gap-6 text-sm font-bold uppercase tracking-widest text-azulejo/50">
                    <a href="#" className="hover:text-placa">Instagram</a>
                    <a href="#" className="hover:text-placa">WhatsApp</a>
                    <a href="#" className="hover:text-placa">Menu Digital</a>
                </div>

                <div className="flex flex-col items-center md:items-end gap-3 text-azulejo/50 mt-4 md:mt-0">
                    <span className="tracking-widest uppercase font-bold text-[10px]">Desenvolvido por:</span>
                    <a href="https://uebistudio.com.br" target="_blank" rel="noopener noreferrer" className="opacity-70 hover:opacity-100 transition-opacity">
                        <img src="/uebipng.png" alt="Logo UEBI" className="h-16 w-auto object-contain" />
                    </a>
                </div>
            </div>
        </footer>
    );
}

function WhatsAppFloat() {
    return (
        <a
            href={WHATSAPP_LINK}
            target="_blank" rel="noopener noreferrer"
            className="fixed bottom-6 right-6 bg-garrafa text-carvao p-4 rounded-full shadow-lg shadow-garrafa/20 hover:scale-110 transition-transform z-50 flex items-center justify-center animate-bounce-slow"
            aria-label="Reservar pelo WhatsApp"
        >
            <MessageCircle className="w-8 h-8 fill-current" />
        </a>
    );
}
