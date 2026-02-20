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
                    <span className="text-pimenta">/</span>[NOME_DO_BAR]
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
                    <MapPin className="w-3.5 h-3.5" /> [BAIRRO_SP] - Original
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
                    src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80"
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
        { name: "Porção do [NOME_DO_BAR]", desc: "Nosso carro-chefe com carne seca, mandioca e queijo coalho.", price: "R$ 68" },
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
                    <button className="border-b-2 border-placa pb-1 font-bold text-placa hover:text-azulejo hover:border-azulejo transition-colors">
                        Baixar Cardápio Completo
                    </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
                    {itens.map((item, i) => (
                        <div key={i} className="group relative">
                            <div className="flex justify-between items-baseline mb-2 border-b border-azulejo/10 border-dashed pb-2">
                                <h4 className="font-bold text-lg group-hover:text-placa transition-colors">{item.name}</h4>
                                <span className="font-serif font-bold text-pimenta whitespace-nowrap pl-4">{item.price}</span>
                            </div>
                            <p className="text-sm text-azulejo/50 line-clamp-2">{item.desc}</p>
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

                <h2 className="text-sm font-bold text-placa uppercase tracking-widest mb-4">— A Semana no [NOME_DO_BAR]</h2>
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
        "https://images.unsplash.com/photo-1549488344-c6a6552bb458?auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1572116469696-31de0f17cb6d?auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1588675402031-6ec7e0892f39?auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1563514995513-05f414bd64a7?auto=format&fit=crop&q=80",
    ];

    return (
        <section id="galeria" className="w-full">
            <div className="container mx-auto px-4 md:px-8 mb-10">
                <h3 className="text-4xl md:text-5xl font-serif font-black uppercase inline-block pr-6 border-b-4 border-pimenta">
                    Retratos de Resenha
                </h3>
            </div>
            <div className="flex flex-col md:flex-row h-[600px] w-full gap-2 px-2">
                {images.map((src, i) => (
                    <div key={i} className="relative flex-1 opacity-80 hover:opacity-100 hover:flex-[1.5] transition-all duration-500 overflow-hidden clip-card cursor-crosshair">
                        <img src={src} alt="Galeria do Bar" className="absolute inset-0 w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-carvao/80 via-transparent to-transparent"></div>
                    </div>
                ))}
            </div>
        </section>
    );
}

function QuemBebeuFalou() {
    return (
        <section className="container mx-auto px-4 md:px-8 text-center max-w-4xl">
            <Music2 className="w-8 h-8 mx-auto text-placa mb-6" />
            <h3 className="text-3xl md:text-5xl font-serif font-black uppercase mb-12 italic">"O verdadeiro suco de São Paulo. Chopp sempre estupidamente gelado e o bolinho de carne é covardia."</h3>

            <div className="flex flex-col items-center justify-center gap-4">
                <div className="flex gap-1 text-placa">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} fill="#FFC400" className="w-5 h-5" />)}
                </div>
                <p className="font-bold text-lg">João Paulo Ferreira / <span className="text-azulejo/50 font-normal">Guia Local Google</span></p>
                <p className="text-sm border border-azulejo/20 px-4 py-1 rounded-full text-azulejo/60 mt-2">Nota: 4.9/5 em 850 avaliações</p>
            </div>
        </section>
    );
}

function ColaAi() {
    return (
        <section id="chegar" className="border-t border-b border-asfalto py-20 bg-carvao">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col lg:flex-row gap-16">
                    <div className="flex-1 space-y-8">
                        <h2 className="text-sm font-bold text-placa uppercase tracking-widest">— Cola Aí</h2>
                        <h3 className="text-5xl font-serif font-black uppercase">Onde a Mágica Acontece</h3>

                        <div className="space-y-6 text-lg font-medium text-azulejo/80">
                            <p className="flex items-start gap-4">
                                <MapPin className="text-pimenta shrink-0 mt-1" />
                                <span>[ENDEREÇO], [BAIRRO_SP] - São Paulo, SP<br /><span className="text-sm text-azulejo/40 block mt-1">CEP: 00000-000</span></span>
                            </p>
                            <div className="h-px w-full bg-asfalto"></div>
                            <p className="flex items-start gap-4">
                                <Clock className="text-garrafa shrink-0 mt-1" />
                                <span>Qua a Sex: 17h às 00h<br />Sáb e Dom: 13h às 23h</span>
                            </p>
                        </div>

                        <div className="flex gap-4 pt-4">
                            <a href="[LINK_MAPS]" target="_blank" className="flex-1 bg-azulejo text-carvao font-bold text-center py-4 clip-card hover:bg-placa transition-colors">Abrir no Google Maps</a>
                            <button className="flex-1 border border-azulejo/30 font-bold text-center py-4 clip-card hover:bg-asfalto transition-colors">Copiar Endereço</button>
                        </div>
                    </div>
                    <div className="flex-1 bg-asfalto clip-card min-h-[400px] flex items-center justify-center border border-azulejo/10">
                        <div className="text-center text-azulejo/30">
                            <Map className="w-16 h-16 mx-auto mb-4 opacity-50" />
                            <p>Embed do mapa entra aqui</p>
                            <p className="text-sm font-mono mt-2">[IFRAME]</p>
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
                        <span className="text-pimenta">/</span>[NOME_DO_BAR]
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
