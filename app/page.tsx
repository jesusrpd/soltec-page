"use client"
import React, { useState } from 'react';
import { 
  Menu, X, Zap, Wrench, Settings, ChevronRight, 
  CheckCircle, MapPin, Phone, Mail, Star, ArrowRight,
  ShieldCheck, Users, Clock, Lightbulb, HardHat,
  Trophy, Briefcase, Handshake, Target
} from 'lucide-react';
import Image from 'next/image';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <div className="min-h-screen bg-[#0f172a] font-sans text-slate-300">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full bg-[#0f172a]/90 backdrop-blur-md z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-white text-[#0f172a] p-2 rounded-lg">
                {/* <Zap size={24} fill="currentColor" /> */}
                <Image src="/img/logotipo.png" alt="Logo Soltec" width={32} height={32} />
              </div>
              <span className="font-bold text-2xl text-white tracking-tight">SOLTEC<span className="text-emerald-500">.</span></span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#inicio" className="text-slate-400 hover:text-emerald-400 font-medium transition-colors">Inicio</a>
              <a href="#nosotros" className="text-slate-400 hover:text-emerald-400 font-medium transition-colors">Nosotros</a>
              <a href="#servicios" className="text-slate-400 hover:text-emerald-400 font-medium transition-colors">Servicios</a>
              <a href="#porque-nosotros" className="text-slate-400 hover:text-emerald-400 font-medium transition-colors">Confianza</a>
              <a href="#proyectos" className="text-slate-400 hover:text-emerald-400 font-medium transition-colors">Proyectos</a>
              <a href="#cotizacion" className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2.5 rounded-full font-semibold transition-all shadow-lg shadow-emerald-600/20">
                Cotizar ahora
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button onClick={toggleMenu} className="text-slate-400 hover:text-emerald-400">
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#1e293b] border-t border-slate-800 shadow-2xl absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-2">
              <a href="#inicio" onClick={toggleMenu} className="block px-3 py-3 text-base font-medium text-slate-300 hover:text-emerald-400">Inicio</a>
              <a href="#nosotros" onClick={toggleMenu} className="block px-3 py-3 text-base font-medium text-slate-300 hover:text-emerald-400">Nosotros</a>
              <a href="#servicios" onClick={toggleMenu} className="block px-3 py-3 text-base font-medium text-slate-300 hover:text-emerald-400">Servicios</a>
              <a href="#porque-nosotros" onClick={toggleMenu} className="block px-3 py-3 text-base font-medium text-slate-300 hover:text-emerald-400">¿Por qué Soltec?</a>
              <a href="#cotizacion" onClick={toggleMenu} className="block px-3 py-3 mt-4 text-center text-base font-bold bg-emerald-600 text-white rounded-md">
                Cotizar Servicio
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <section id="inicio" className="relative pt-20 pb-32 lg:pt-32 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/img/hero.jpg" 
            alt="Mantenimiento Industrial en modo oscuro" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0f172a] via-[#0f172a]/80 to-[#0f172a]"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center md:text-left">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-8 text-sm font-bold uppercase tracking-widest">
              Tecnología e Infraestructura
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-none mb-8">
              Tu aliado <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">técnico e industrial</span> de confianza.
            </h1>
            <p className="text-xl text-slate-400 mb-10 max-w-2xl leading-relaxed">
              En Soltec integramos el suministro de materiales de alta ingeniería con servicios de mantenimiento, remodelación y reparación de maquinaria especializada.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <a href="#cotizacion" className="flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-emerald-600/30">
                Iniciar Proyecto <ArrowRight size={20} />
              </a>
              <a href="#servicios" className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all">
                Nuestros Servicios
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- ABOUT US SECTION --- */}
      <section id="nosotros" className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1e293b]/50 border border-slate-800 rounded-[3rem] p-8 lg:p-16 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px]"></div>
            
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-emerald-400 font-bold tracking-[0.2em] uppercase text-sm">Nuestra Identidad</h2>
                <h3 className="text-4xl md:text-5xl font-black text-white leading-tight">Empresa moderna con visión <span className="text-emerald-500">interdisciplinaria</span>.</h3>
                <div className="h-1.5 w-20 bg-emerald-500 rounded-full"></div>
                <p className="text-xl text-slate-300 leading-relaxed pt-4">
                  Somos una empresa moderna, fundada por un equipo de profesionales interdisciplinarios con amplia experiencia en construcción, ventas y servicio al cliente.
                </p>
                <p className="text-lg text-slate-400 leading-relaxed">
                  Nos especializamos en proporcionar soluciones integrales para proyectos que requieren diversas especialidades, unificando procesos para garantizar resultados excepcionales en cada entrega.
                </p>
                
                <div className="grid grid-cols-2 gap-6 pt-6">
                  <div className="flex items-center gap-3 group">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                      <Target size={24} />
                    </div>
                    <span className="text-sm font-semibold text-slate-200">Soluciones a Medida</span>
                  </div>
                  <div className="flex items-center gap-3 group">
                    <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                      <Handshake size={24} />
                    </div>
                    <span className="text-sm font-semibold text-slate-200">Servicio de Élite</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#0f172a] p-10 rounded-3xl border border-slate-800 flex flex-col items-center text-center justify-center group hover:border-emerald-500/50 transition-colors">
                  <Briefcase className="text-emerald-400 mb-4" size={40} />
                  <p className="text-white font-black text-lg uppercase tracking-wide">Profesionales</p>
                  <p className="text-slate-500 text-xs mt-2 uppercase font-bold tracking-widest">Expertos Interdisciplinarios</p>
                </div>
                <div className="bg-emerald-600 p-10 rounded-3xl flex flex-col items-center text-center justify-center text-white shadow-xl shadow-emerald-600/20">
                  <p className="text-5xl font-black mb-2">360°</p>
                  <p className="text-emerald-100 text-sm font-bold uppercase tracking-widest leading-tight">Enfoque Integral en Proyectos</p>
                </div>
                <div className="sm:col-span-2 bg-slate-800/80 p-8 rounded-3xl border border-slate-700 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-emerald-500/20 p-3 rounded-xl">
                      <Users className="text-emerald-400" size={24} />
                    </div>
                    <div>
                      <p className="text-white font-bold uppercase text-xs tracking-widest">Equipo Directivo</p>
                      <p className="text-slate-400 text-sm">Experiencia consolidada en el sector</p>
                    </div>
                  </div>
                  <div className="hidden sm:block">
                     <div className="h-10 w-px bg-slate-700 mx-4"></div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="bg-emerald-500/20 p-3 rounded-xl">
                      <CheckCircle className="text-emerald-400" size={24} />
                    </div>
                    <div>
                      <p className="text-white font-bold uppercase text-xs tracking-widest">Garantía</p>
                      <p className="text-slate-400 text-sm">Calidad certificada</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="servicios" className="py-24 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-emerald-400 font-bold tracking-[0.2em] uppercase text-sm mb-4">Especialización Soltec</h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white mb-6">Soluciones técnicas integrales</h3>
            <div className="h-1.5 w-24 bg-emerald-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Service 1 */}
            <div className="group bg-[#1e293b] rounded-3xl p-10 border border-slate-800 hover:border-emerald-500/50 transition-all duration-500">
              <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Zap size={32} />
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Suministro de Materiales</h4>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Venta mayorista y minorista de materiales eléctricos, electrónicos de alta precisión, plomería industrial y sistemas hidráulicos.
              </p>
              <div className="space-y-3">
                {['Tubería de alta presión', 'Componentes electrónicos', 'Material eléctrico industrial'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm font-medium">
                    <CheckCircle size={16} className="text-emerald-500" /> {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Service 2 */}
            <div className="group bg-[#1e293b] rounded-3xl p-10 border border-emerald-500/30 relative overflow-hidden transition-all duration-500">
              <div className="absolute -right-12 -top-12 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl"></div>
              <div className="w-16 h-16 bg-emerald-500 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-emerald-500/20">
                <Wrench size={32} />
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Mantenimiento y Remodelación</h4>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Ejecución profesional de mantenimiento preventivo, remodelaciones de interiores corporativos y acabados de lujo para alta gama.
              </p>
              <div className="space-y-3">
                {['Mantenimiento institucional', 'Remodelaciones 360°', 'Acabados profesionales'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm font-medium">
                    <CheckCircle size={16} className="text-emerald-500" /> {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Service 3 */}
            <div className="group bg-[#1e293b] rounded-3xl p-10 border border-slate-800 hover:border-emerald-500/50 transition-all duration-500">
              <div className="w-16 h-16 bg-cyan-500/10 text-cyan-400 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <Settings size={32} />
              </div>
              <h4 className="text-2xl font-bold text-white mb-4">Reparación Especializada</h4>
              <p className="text-slate-400 mb-8 leading-relaxed">
                Servicio técnico experto en reparación de maquinaria industrial y electrodomésticos de línea blanca comercial e industrial.
              </p>
              <div className="space-y-3">
                {['Diagnóstico electrónico', 'Reparación de maquinaria', 'Soporte técnico 24/7'].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-sm font-medium">
                    <CheckCircle size={16} className="text-cyan-500" /> {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHY SOLTEC SECTION --- */}
      <section id="porque-nosotros" className="py-24 bg-[#0f172a] border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-emerald-500/10 rounded-3xl blur-2xl"></div>
              <div className="relative grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  className="rounded-2xl shadow-2xl h-64 w-full object-cover" 
                  alt="Técnico Soltec"
                />
                <img 
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
                  className="rounded-2xl shadow-2xl h-64 w-full object-cover mt-8" 
                  alt="Supervisión Soltec"
                />
              </div>
              {/* Badge */}
              <div className="absolute bottom-10 right-10 bg-emerald-500 p-6 rounded-2xl shadow-2xl max-w-[200px] hidden sm:block">
                <p className="text-slate-900 font-black text-3xl mb-1">100%</p>
                <p className="text-slate-900 font-bold text-sm leading-tight uppercase">Confianza Asegurada</p>
              </div>
            </div>

            <div>
              <h2 className="text-emerald-400 font-bold tracking-widest uppercase text-sm mb-4">Compromiso de Calidad</h2>
              <h3 className="text-4xl md:text-5xl font-black text-white mb-8">¿Por qué elegir Soltec?</h3>
              <p className="text-lg text-slate-400 mb-12">
                Nuestra reputación se basa en la seguridad y el control total de cada obra. No somos solo instaladores, somos gestores de confianza para tu infraestructura.
              </p>

              <div className="grid sm:grid-cols-1 gap-8">
                <div className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 bg-slate-800 p-4 rounded-2xl group-hover:bg-emerald-500/20 transition-colors">
                    <HardHat className="text-emerald-400" size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Supervisión Constante</h4>
                    <p className="text-slate-400">Cada proyecto cuenta con un supervisor asignado que audita la calidad y el cumplimiento de tiempos en tiempo real.</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 bg-slate-800 p-4 rounded-2xl group-hover:bg-emerald-500/20 transition-colors">
                    <Users className="text-emerald-400" size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Identificación Personal</h4>
                    <p className="text-slate-400">Nuestro equipo está plenamente identificado y uniformado, garantizando seguridad y tranquilidad en tus instalaciones.</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 bg-slate-800 p-4 rounded-2xl group-hover:bg-emerald-500/20 transition-colors">
                    <Clock className="text-emerald-400" size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Atención Rápida y Eficaz</h4>
                    <p className="text-slate-400">Sabemos que el tiempo es dinero. Respondemos a tus solicitudes con agilidad industrial y logística de punta.</p>
                  </div>
                </div>

                <div className="flex gap-6 items-start group">
                  <div className="flex-shrink-0 bg-slate-800 p-4 rounded-2xl group-hover:bg-emerald-500/20 transition-colors">
                    <ShieldCheck className="text-emerald-400" size={32} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">Equipo Altamente Confiable</h4>
                    <p className="text-slate-400">Seleccionamos rigurosamente a nuestros técnicos para asegurar que solo expertos pisen tu negocio u hogar.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- PROJECTS GALLERY --- */}
      <section id="proyectos" className="py-24 bg-[#020617]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-cyan-400 font-bold tracking-widest uppercase text-sm mb-4">Portafolio</h2>
          <h3 className="text-4xl font-extrabold text-white mb-6">Desafíos Superados</h3>
          <p className="text-slate-500 max-w-2xl mx-auto">Nuestros proyectos demuestran nuestra capacidad técnica en situaciones críticas y de alta complejidad.</p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { 
              title: "Instalación de Plomeria", 
              tag: "Hidráulica", 
              img: "/projects/h1.jpeg",
            },
            { 
              title: "Muros anti-humedad", 
              tag: "Hidráulica", 
              img: "/projects/h2.jpeg",
            },
            { 
              title: "Sistema de Fontanería", 
              tag: "Hidráulica", 
              img: "/projects/h3.jpeg",
            },
            { 
              title: "Cableado Eléctrico", 
              tag: "Eléctrica", 
              img: "/projects/r1.jpeg",
            },
            { 
              title: "Guía de cimentación", 
              tag: "Reparación", 
              img: "/projects/r2.jpeg",
            },
            { 
              title: "Guía de medidor", 
              tag: "Eléctrica", 
              img: "/projects/r3.jpeg",
            },
            { 
              title: "Trampas de agua", 
              tag: "Materiales", 
              img: "/projects/s1.jpeg",
            },
            { 
              title: "Sistema de gases", 
              tag: "Materiales", 
              img: "/projects/s2.jpeg",
            }
          ].map((project, i) => (
            <div key={i} className="group relative rounded-3xl overflow-hidden border border-slate-800">
              <img src={project.img} alt={project.title} className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <span className="inline-block bg-emerald-500/20 text-emerald-400 text-[10px] font-black uppercase px-2 py-1 rounded-md mb-3 border border-emerald-500/30">
                  {project.tag}
                </span>
                <h4 className="text-2xl font-bold text-white mb-2">{project.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CONTACT & QUOTE SECTION --- */}
      <section id="cotizacion" className="py-24 bg-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1e293b] rounded-[3rem] overflow-hidden shadow-2xl flex flex-col lg:flex-row border border-slate-800">
            
            {/* Left Info */}
            <div className="lg:w-2/5 p-12 lg:p-16 bg-gradient-to-br from-emerald-600 to-emerald-800 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-4xl font-black mb-6 leading-tight">Garantiza el éxito de tu obra hoy.</h3>
                <p className="text-emerald-50 mb-12 text-lg">
                  Completa el formulario y recibe atención especializada para tu cotización de materiales o servicios técnicos.
                </p>

                <div className="space-y-8">
                  {[
                    { icon: <Phone size={24}/>, label: "Línea Directa", val: "55 9876 5432" },
                    { icon: <Mail size={24}/>, label: "Correo Corporativo", val: "contacto@soltec.mx" },
                    { icon: <MapPin size={24}/>, label: "Oficina CDMX", val: "Av. Industrial 45, Edificio Soltec" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-5">
                      <div className="bg-white/10 p-4 rounded-2xl">{item.icon}</div>
                      <div>
                        <p className="text-emerald-200 text-xs font-bold uppercase tracking-widest">{item.label}</p>
                        <p className="text-lg font-bold">{item.val}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-emerald-500/30 flex items-center gap-3">
                <div className="flex -space-x-3">
                  {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full border-2 border-emerald-600 bg-slate-300"></div>)}
                </div>
                <p className="text-xs font-medium text-emerald-50">Más de 500 empresas confían en nosotros.</p>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:w-3/5 p-12 lg:p-16">
              <form className="grid grid-cols-1 gap-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Nombre Completo</label>
                    <input type="text" className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-4 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all" placeholder="Juan Pérez" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Teléfono</label>
                    <input type="tel" className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-4 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none transition-all" placeholder="55 0000 0000" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Tipo de Servicio</label>
                  <select className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-4 text-white focus:border-emerald-500 outline-none transition-all appearance-none cursor-pointer">
                    <option>Suministro de Materiales</option>
                    <option>Mantenimiento y Remodelación</option>
                    <option>Reparación de Maquinaria</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 block">Mensaje / Detalle del Proyecto</label>
                  <textarea rows={4} className="w-full bg-[#0f172a] border border-slate-700 rounded-xl px-4 py-4 text-white focus:border-emerald-500 outline-none transition-all resize-none" placeholder="Cuéntanos qué necesitas..."></textarea>
                </div>
                <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-black uppercase tracking-widest py-5 rounded-xl transition-all shadow-xl shadow-emerald-900/40 text-sm flex items-center justify-center gap-3 mt-4">
                  Enviar Solicitud <ChevronRight size={18} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-[#020617] py-20 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              {/* <Zap size={28} className="text-emerald-500" fill="currentColor" /> */}
              <Image src="/img/logotipo.png" alt="Logo Soltec" width={32} height={32} />
              <span className="font-bold text-2xl text-white tracking-tight">SOLTEC<span className="text-emerald-500">.</span></span>
            </div>
            <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
              Líderes en ingeniería y suministros técnicos. Soluciones integrales para la industria, el comercio y el hogar con el sello de calidad Soltec.
            </p>
            <div className="flex gap-4">
              {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 bg-slate-900 rounded-full border border-slate-800 flex items-center justify-center hover:bg-emerald-500 hover:text-[#0f172a] transition-all cursor-pointer"><Star size={16} /></div>)}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Servicios</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Venta Eléctrica</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Sistemas Hidráulicos</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Mantenimiento Industrial</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition-colors">Remodelación Luxury</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Emergencias</h4>
            <p className="text-blue-400 font-black text-lg mb-2">800-SOLTEC-24</p>
            <p className="text-slate-500 text-xs leading-relaxed italic">Atención técnica prioritaria para clientes con póliza de mantenimiento activa.</p>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600 gap-4">
          <p>&copy; {new Date().getFullYear()} Soltec S.A. de C.V. Todos los derechos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
          </div>
        </div>
      </footer>
    </div>
  );
}