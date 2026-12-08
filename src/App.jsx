import React, { useState, useEffect } from 'react';
import {
  Volume2,
  Flame,
  Award,
  CheckCircle2,
  XCircle,
  ArrowRight,
  GraduationCap,
  Sparkles,
  ChevronLeft,
  MessageSquare,
  Languages,
  Send,
  SearchCheck,
  Puzzle,
  PenTool,
  Layers,
  Calculator,
  Infinity as InfinityIcon
} from 'lucide-react';
import {
  INFO_ESTACIONES,
  obtenerEjercicioPorEstacion,
  obtenerRangoPorNivel
} from './datosCampus';

const ICONOS_ESTACION = {
  chat: MessageSquare,
  cloze: Layers,
  emparejamiento: Puzzle,
  construccion: PenTool,
  errores: SearchCheck,
  contabilidad: Calculator
};

export default function App() {
  // Progreso persistente por estación en localStorage (Costo $0)
  const [xp, setXp] = useState(() => Number(localStorage.getItem('cl_xp')) || 120);
  const [racha, setRacha] = useState(() => Number(localStorage.getItem('cl_racha')) || 3);
  const [nivelesPorEstacion, setNivelesPorEstacion] = useState(() => {
    const base = {
      chat: 1,
      cloze: 1,
      emparejamiento: 1,
      construccion: 1,
      errores: 1,
      contabilidad: 1
    };
    try {
      const guardado = JSON.parse(localStorage.getItem('cl_niveles'));
      return guardado ? { ...base, ...guardado } : base;
    } catch {
      return base;
    }
  });

  useEffect(() => {
    localStorage.setItem('cl_xp', String(xp));
    localStorage.setItem('cl_racha', String(racha));
    localStorage.setItem('cl_niveles', JSON.stringify(nivelesPorEstacion));
  }, [xp, racha, nivelesPorEstacion]);

  // Estado de sesión activa
  const [estacionActiva, setEstacionActiva] = useState(null);
  const [ejercicioActual, setEjercicioActual] = useState(null);
  const [combo, setCombo] = useState(0);
  const [estadoRespuesta, setEstadoRespuesta] = useState(null);

  // Estados específicos por dinámica
  const [palabrasElegidas, setPalabrasElegidas] = useState([]);
  const [textoEscrito, setTextoEscrito] = useState('');

  // Chat
  const [mostrarTraduccionChat, setMostrarTraduccionChat] = useState(false);
  const [mensajeChatUsuario, setMensajeChatUsuario] = useState('');
  const [analisisPalabrasChat, setAnalisisPalabrasChat] = useState([]);
  const [feedbackChatNativo, setFeedbackChatNativo] = useState('');

  // Emparejamiento
  const [seleccionIzquierda, setSeleccionIzquierda] = useState(null);
  const [paresResueltos, setParesResueltos] = useState([]);
  const [errorEmparejamiento, setErrorEmparejamiento] = useState(null);
  const [opcionesDerechaMezcladas, setOpcionesDerechaMezcladas] = useState([]);

  // Cloze
  const [espaciosCloze, setEspaciosCloze] = useState([]);

  // Cazador de Errores
  const [indicePalabraTocada, setIndicePalabraTocada] = useState(null);

  // Clasificador Contable
  const [categoriaContableElegida, setCategoriaContableElegida] = useState(null);

  const reproducirAudio = (texto, velocidad = 0.85) => {
    if (!('speechSynthesis' in window) || !texto) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = 'en-US';
    utterance.rate = velocidad;

    const voces = window.speechSynthesis.getVoices();
    const vozIngles =
      voces.find(
        (v) =>
          v.lang.startsWith('en-') &&
          (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Microsoft'))
      ) || voces.find((v) => v.lang.startsWith('en-'));
    if (vozIngles) utterance.voice = vozIngles;

    window.speechSynthesis.speak(utterance);
  };

  const cargarNivelEnEstacion = (estacion, nivel) => {
    const ej = obtenerEjercicioPorEstacion(estacion.id, nivel);
    setEjercicioActual(ej);
    setPalabrasElegidas([]);
    setTextoEscrito('');
    setEstadoRespuesta(null);
    setMostrarTraduccionChat(false);
    setMensajeChatUsuario('');
    setAnalisisPalabrasChat([]);
    setFeedbackChatNativo('');
    setSeleccionIzquierda(null);
    setParesResueltos([]);
    setErrorEmparejamiento(null);
    setIndicePalabraTocada(null);
    setCategoriaContableElegida(null);

    if (ej.tipo === 'emparejamiento') {
      setOpcionesDerechaMezcladas([...ej.pares].sort(() => Math.random() - 0.5));
    }
    if (ej.tipo === 'cloze') {
      setEspaciosCloze(new Array(ej.respuestasCorrectas.length).fill(null));
    }

    const textoSonido =
      ej.tipo === 'chat'
        ? ej.mensajeEntrante
        : ej.tipo === 'clasificador_contable'
        ? ej.cuenta
        : ej.audioTexto;

    if (textoSonido) {
      setTimeout(() => reproducirAudio(textoSonido, 0.85), 300);
    }
  };

  const abrirEstacion = (estacion) => {
    setEstacionActiva(estacion);
    setCombo(0);
    const nivelActual = nivelesPorEstacion[estacion.id] || 1;
    cargarNivelEnEstacion(estacion, nivelActual);
  };

  const avanzarSiguienteNivelInfinito = () => {
    const id = estacionActiva.id;
    const siguienteNivel = (nivelesPorEstacion[id] || 1) + 1;
    setNivelesPorEstacion((prev) => ({ ...prev, [id]: siguienteNivel }));
    cargarNivelEnEstacion(estacionActiva, siguienteNivel);
  };

  const reintentarMismoNivel = () => {
    const nivelActual = nivelesPorEstacion[estacionActiva.id] || 1;
    cargarNivelEnEstacion(estacionActiva, nivelActual);
  };

  const normalizar = (str) =>
    str
      .toLowerCase()
      .replace(/[.,?!¡¿']/g, '')
      .replace(/\s+/g, ' ')
      .trim();

  // Lógica Emparejamiento
  const manejarClicDerecha = (parDerecha) => {
    if (!seleccionIzquierda || estadoRespuesta) return;
    if (seleccionIzquierda.id === parDerecha.id) {
      const nuevosResueltos = [...paresResueltos, parDerecha.id];
      setParesResueltos(nuevosResueltos);
      setSeleccionIzquierda(null);
      reproducirAudio(parDerecha.en, 0.85);

      if (nuevosResueltos.length === ejercicioActual.pares.length) {
        setEstadoRespuesta('correcto');
        const nuevoCombo = combo + 1;
        setCombo(nuevoCombo);
        setXp((prev) => prev + (nuevoCombo >= 2 ? 25 : 15));
      }
    } else {
      setErrorEmparejamiento(parDerecha.id);
      setCombo(0);
      setTimeout(() => {
        setErrorEmparejamiento(null);
        setSeleccionIzquierda(null);
      }, 600);
    }
  };

  // Lógica Cloze
  const asignarOpcionCloze = (palabra) => {
    if (estadoRespuesta) return;
    const primerVacio = espaciosCloze.findIndex((val) => val === null);
    if (primerVacio === -1) return;
    const copia = [...espaciosCloze];
    copia[primerVacio] = palabra;
    setEspaciosCloze(copia);
  };

  const limpiarEspacioCloze = (idx) => {
    if (estadoRespuesta) return;
    const copia = [...espaciosCloze];
    copia[idx] = null;
    setEspaciosCloze(copia);
  };

  // Lógica Chat
  const evaluarChat = () => {
    const limpioUsuario = normalizar(mensajeChatUsuario);
    const esExacto = ejercicioActual.aceptadas.some((op) => normalizar(op) === limpioUsuario);

    const palabrasUsuario = mensajeChatUsuario.trim().split(/\s+/);
    const palabrasModelo = ejercicioActual.respuestaModelo.split(/\s+/);

    const analisis = palabrasUsuario.map((palabra, idx) => {
      const limpia = normalizar(palabra);
      const esperada = palabrasModelo[idx] ? normalizar(palabrasModelo[idx]) : '';
      const coincideEnPosicion = limpia === esperada;
      const existeEnModelo = palabrasModelo.some((pm) => normalizar(pm) === limpia);
      return {
        palabra,
        correcta: coincideEnPosicion || (esExacto && existeEnModelo)
      };
    });

    setAnalisisPalabrasChat(analisis);

    if (esExacto) {
      setEstadoRespuesta('correcto');
      setFeedbackChatNativo(ejercicioActual.respuestaCierre);
      const nuevoCombo = combo + 1;
      setCombo(nuevoCombo);
      setXp((prev) => prev + (nuevoCombo >= 2 ? 30 : 20));
      reproducirAudio(ejercicioActual.respuestaCierre, 0.85);
    } else {
      setEstadoRespuesta('incorrecto');
      const palabrasFalladas = analisis.filter((a) => !a.correcta).map((a) => `"${a.palabra}"`);
      const mensajeError =
        palabrasFalladas.length > 0
          ? `Sorry, I didn't quite understand ${palabrasFalladas.join(', ')}. Could you check your spelling?`
          : `Sorry, I didn't understand the sentence structure. Check the hint below.`;
      setFeedbackChatNativo(mensajeError);
      setCombo(0);
      reproducirAudio("Sorry, I didn't quite understand that.", 0.85);
    }
  };

  // Lógica Cazador de Errores
  const seleccionarPalabraError = (idx) => {
    if (estadoRespuesta) return;
    setIndicePalabraTocada(idx);
    if (idx === ejercicioActual.indiceError) {
      setEstadoRespuesta('correcto');
      const nuevoCombo = combo + 1;
      setCombo(nuevoCombo);
      setXp((prev) => prev + (nuevoCombo >= 2 ? 25 : 15));
      reproducirAudio(ejercicioActual.oracionCorregida, 0.85);
    } else {
      setEstadoRespuesta('incorrecto');
      setCombo(0);
    }
  };

  // Lógica Clasificador Contable
  const evaluarCategoriaContable = (opcion) => {
    if (estadoRespuesta) return;
    setCategoriaContableElegida(opcion);
    if (opcion === ejercicioActual.categoriaCorrecta) {
      setEstadoRespuesta('correcto');
      const nuevoCombo = combo + 1;
      setCombo(nuevoCombo);
      setXp((prev) => prev + (nuevoCombo >= 2 ? 25 : 15));
      reproducirAudio(ejercicioActual.cuenta, 0.85);
    } else {
      setEstadoRespuesta('incorrecto');
      setCombo(0);
    }
  };

  // Verificación general para Construcción y Cloze
  const verificarRespuesta = () => {
    if (ejercicioActual.tipo === 'chat') {
      evaluarChat();
      return;
    }

    let esCorrecto = false;

    if (ejercicioActual.tipo === 'construccion') {
      if (ejercicioActual.subtipo === 'escritura') {
        const limpio = normalizar(textoEscrito);
        esCorrecto = ejercicioActual.aceptadas.some((op) => normalizar(op) === limpio);
      } else {
        const respuestaUsuario = palabrasElegidas.map((p) => p.palabra).join(' ');
        const respuestaEsperada = ejercicioActual.respuestaCorrecta.join(' ');
        esCorrecto = respuestaUsuario === respuestaEsperada;
      }
    } else if (ejercicioActual.tipo === 'cloze') {
      esCorrecto = ejercicioActual.respuestasCorrectas.every((resp, i) => espaciosCloze[i] === resp);
    }

    if (esCorrecto) {
      setEstadoRespuesta('correcto');
      const nuevoCombo = combo + 1;
      setCombo(nuevoCombo);
      setXp((prev) => prev + (nuevoCombo >= 2 ? 25 : 15));
      if (ejercicioActual.audioTexto) reproducirAudio(ejercicioActual.audioTexto, 0.85);
    } else {
      setEstadoRespuesta('incorrecto');
      setCombo(0);
    }
  };

  // =========================================================================
  // VISTA 1: PANEL DE 6 ESTACIONES INDEPENDIENTES CON RANGOS Y NIVELES INFINITOS
  // =========================================================================
  if (!estacionActiva || !ejercicioActual) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-16">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
{}
<div className="flex items-center gap-3">
  <img
    src="/logo.png"
    alt="Logo CampusLingua"
    className="w-11 h-11 rounded-xl object-contain bg-white border border-slate-200 p-1 shadow-xs"
  />
  <div>
    <h1 className="font-bold text-lg tracking-tight text-slate-900 leading-none">
      LINGUA-24
    </h1>
    <span className="text-xs font-medium text-slate-500">
      Estaciones Universitarias 
    </span>
  </div>
</div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full text-amber-700 font-semibold text-sm">
                <Flame className="w-4 h-4 fill-amber-500 text-amber-500" />
                <span>{racha} días</span>
              </div>
              <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-200 px-3 py-1.5 rounded-full text-blue-700 font-semibold text-sm">
                <Award className="w-4 h-4 text-blue-600" />
                <span>{xp} XP</span>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-5xl mx-auto px-4 pt-10">
          <div className="mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-3 py-1 rounded-full mb-3">
              <InfinityIcon className="w-3.5 h-3.5" />
              Rangos Académicos Progresivos
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Elige una estación para entrenar
            </h2>
            <p className="text-slate-600 mt-1 text-sm">
              Cada estación sube de nivel infinitamente a medida que avanzas. Cambia de estación cuando quieras sin perder tu progreso.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {INFO_ESTACIONES.map((est, index) => {
              const Icono = ICONOS_ESTACION[est.id];
              const nivelActual = nivelesPorEstacion[est.id] || 1;
              const rango = obtenerRangoPorNivel(nivelActual);

              return (
                <div
                  key={est.id}
                  className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className={`bg-gradient-to-br ${est.color} text-white p-3 rounded-2xl shadow-xs`}>
                        <Icono className="w-6 h-6" />
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-xs font-extrabold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-lg">
                          Nivel {nivelActual}
                        </span>
                        <span className={`text-[11px] font-bold border px-2 py-0.5 rounded-md ${rango.badge}`}>
                          {rango.nombre}
                        </span>
                      </div>
                    </div>

                    <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                      Estación {index + 1} · {est.etiqueta}
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{est.titulo}</h3>
                    <p className="text-slate-600 text-sm mt-1.5 mb-6">{est.subtitulo}</p>
                  </div>

                  <button
                    onClick={() => abrirEstacion(est)}
                    className="w-full bg-blue-700 hover:bg-blue-800 active:translate-y-0.5 text-white font-semibold py-3 px-4 rounded-xl shadow-xs transition-all flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    <span>Entrenar Nivel {nivelActual}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </main>
      </div>
    );
  }

  // =========================================================================
  // VISTA 2: ENTRENAMIENTO INFINITO DENTRO DE LA ESTACIÓN ELEGIDA
  // =========================================================================
  const nivelEnCurso = nivelesPorEstacion[estacionActiva.id] || 1;
  const rangoEnCurso = obtenerRangoPorNivel(nivelEnCurso);

  const botonHabilitado =
    ejercicioActual.tipo === 'construccion'
      ? ejercicioActual.subtipo === 'escritura'
        ? textoEscrito.trim().length > 0
        : palabrasElegidas.length > 0
      : ejercicioActual.tipo === 'chat'
      ? mensajeChatUsuario.trim().length > 0
      : ejercicioActual.tipo === 'cloze'
      ? espaciosCloze.every((e) => e !== null)
      : false;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between text-slate-900">
      {/* Barra superior con cambio libre de estación */}
      <div className="bg-white border-b border-slate-200 px-4 py-3.5">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          <button
            onClick={() => setEstacionActiva(null)}
            className="flex items-center gap-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 px-3 py-2 rounded-xl font-semibold text-sm transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Cambiar Estación</span>
          </button>

          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-100 px-3 py-1 rounded-full">
              {estacionActiva.titulo} · Nivel {nivelEnCurso}
            </span>
            <span className={`hidden sm:inline-block text-xs font-bold border px-2.5 py-0.5 rounded-full ${rangoEnCurso.badge}`}>
              {rangoEnCurso.nombre}
            </span>
            {combo >= 2 && (
              <span className="flex items-center gap-1 bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-1 rounded-full">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                x{combo}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full text-blue-700 font-bold text-sm">
            <Award className="w-4 h-4 text-blue-600" />
            <span>{xp} XP</span>
          </div>
        </div>
      </div>

      {/* Área central */}
      <main className="max-w-2xl w-full mx-auto px-4 py-8 flex-1 flex flex-col justify-center">
        {/* -----------------------------------------------------------------
            1. SIMULADOR DE CHAT NATIVO
        ----------------------------------------------------------------- */}
        {ejercicioActual.tipo === 'chat' && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-5">
              Responde al mensaje en inglés:
            </h2>
            <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
              <div className="bg-slate-900 text-white px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-600 flex items-center justify-center font-bold text-sm">
                    {ejercicioActual.interlocutor[0]}
                  </div>
                  <div>
                    <div className="font-bold text-sm leading-tight">{ejercicioActual.interlocutor}</div>
                    <div className="text-xs text-emerald-400 flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                      {ejercicioActual.rol} · En línea
                    </div>
                  </div>
                </div>
                <MessageSquare className="w-5 h-5 text-slate-400" />
              </div>

              <div className="p-5 space-y-4 bg-slate-50/70">
                <div className="flex flex-col items-start max-w-[85%]">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-none p-4 shadow-xs">
                    <p className="text-slate-800 font-medium text-base">{ejercicioActual.mensajeEntrante}</p>

                    {mostrarTraduccionChat && (
                      <p className="text-sm text-blue-700 bg-blue-50 px-3 py-1.5 rounded-lg mt-2 border border-blue-100">
                        {ejercicioActual.traduccionEntrante}
                      </p>
                    )}

                    <div className="flex items-center gap-2 mt-3 pt-2 border-t border-slate-100">
                      <button
                        onClick={() => reproducirAudio(ejercicioActual.mensajeEntrante, 0.85)}
                        className="text-xs font-bold text-blue-700 hover:bg-blue-50 px-2.5 py-1 rounded-lg flex items-center gap-1 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" /> Escuchar
                      </button>
                      <button
                        onClick={() => reproducirAudio(ejercicioActual.mensajeEntrante, 0.55)}
                        className="text-xs font-bold text-slate-600 hover:bg-slate-100 px-2 py-1 rounded-lg cursor-pointer"
                      >
                        0.55x
                      </button>
                      <button
                        onClick={() => setMostrarTraduccionChat(!mostrarTraduccionChat)}
                        className="text-xs font-bold text-indigo-700 hover:bg-indigo-50 px-2.5 py-1 rounded-lg flex items-center gap-1 ml-auto cursor-pointer"
                      >
                        <Languages className="w-3.5 h-3.5" />
                        {mostrarTraduccionChat ? 'Ocultar español' : 'Ver traducción'}
                      </button>
                    </div>
                  </div>
                </div>

                {analisisPalabrasChat.length > 0 && (
                  <div className="flex flex-col items-end">
                    <div
                      className={`rounded-2xl rounded-tr-none p-4 max-w-[85%] border ${
                        estadoRespuesta === 'correcto'
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-rose-50 text-slate-900 border-rose-300'
                      }`}
                    >
                      <div className="flex flex-wrap gap-1.5 text-base font-semibold">
                        {analisisPalabrasChat.map((item, idx) => (
                          <span
                            key={idx}
                            className={
                              estadoRespuesta === 'correcto'
                                ? 'text-white'
                                : item.correcta
                                ? 'text-slate-800'
                                : 'bg-rose-600 text-white px-2 py-0.5 rounded-md underline decoration-wavy'
                            }
                          >
                            {item.palabra}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {feedbackChatNativo && (
                  <div className="flex flex-col items-start max-w-[85%]">
                    <div
                      className={`rounded-2xl rounded-tl-none p-4 border text-sm font-medium ${
                        estadoRespuesta === 'correcto'
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                          : 'bg-amber-50 border-amber-200 text-amber-950'
                      }`}
                    >
                      {feedbackChatNativo}
                    </div>
                  </div>
                )}
              </div>

              <div className="p-4 bg-white border-t border-slate-200">
                <p className="text-xs text-slate-500 mb-2 font-medium">{ejercicioActual.pistaRespuesta}</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={mensajeChatUsuario}
                    onChange={(e) => setMensajeChatUsuario(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === 'Enter' && botonHabilitado && !estadoRespuesta && evaluarChat()
                    }
                    disabled={estadoRespuesta !== null}
                    placeholder="Escribe tu respuesta en inglés..."
                    className="flex-1 bg-slate-50 border border-slate-300 focus:border-blue-600 focus:bg-white focus:outline-none rounded-xl px-4 py-3 text-base font-medium"
                  />
                  {!estadoRespuesta && (
                    <button
                      onClick={evaluarChat}
                      disabled={!botonHabilitado}
                      className={`px-4 rounded-xl flex items-center justify-center transition-all ${
                        botonHabilitado
                          ? 'bg-blue-700 hover:bg-blue-800 text-white cursor-pointer'
                          : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* -----------------------------------------------------------------
            2. COMPLETAR EN CONTEXTO (CLOZE)
        ----------------------------------------------------------------- */}
        {ejercicioActual.tipo === 'cloze' && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Completa los espacios en el contexto:
            </h2>
            <div className="bg-white border border-slate-200 rounded-2xl p-6 mb-6 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <button
                  onClick={() => reproducirAudio(ejercicioActual.audioTexto, 0.85)}
                  className="bg-blue-700 hover:bg-blue-800 text-white p-2.5 rounded-xl cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                </button>
                <button
                  onClick={() => reproducirAudio(ejercicioActual.audioTexto, 0.55)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-2 rounded-xl text-xs font-bold cursor-pointer"
                >
                  0.55x
                </button>
                <span className="text-xs text-slate-500 ml-2">{ejercicioActual.traduccion}</span>
              </div>

              <p className="text-xl font-semibold text-slate-800 leading-relaxed">
                {ejercicioActual.partes.map((parte, idx) => (
                  <React.Fragment key={idx}>
                    <span>{parte}</span>
                    {idx < espaciosCloze.length && (
                      <button
                        onClick={() => limpiarEspacioCloze(idx)}
                        className={`inline-flex items-center justify-center min-w-[120px] px-3 py-1 mx-1 rounded-xl border-2 font-bold align-baseline transition-all ${
                          espaciosCloze[idx]
                            ? 'bg-blue-50 border-blue-500 text-blue-900 cursor-pointer'
                            : 'bg-slate-100 border-dashed border-slate-300 text-slate-400'
                        }`}
                      >
                        {espaciosCloze[idx] || '______'}
                      </button>
                    )}
                  </React.Fragment>
                ))}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
              {ejercicioActual.opciones.map((op, idx) => {
                const yaUsada = espaciosCloze.includes(op);
                return (
                  <button
                    key={idx}
                    disabled={yaUsada || estadoRespuesta !== null}
                    onClick={() => asignarOpcionCloze(op)}
                    className={`px-5 py-2.5 rounded-xl font-bold border transition-all ${
                      yaUsada
                        ? 'bg-slate-200 border-slate-200 text-transparent cursor-default'
                        : 'bg-white border-slate-300 text-slate-800 hover:border-blue-500 hover:bg-blue-50 cursor-pointer shadow-xs'
                    }`}
                  >
                    {op}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* -----------------------------------------------------------------
            3. EMPAREJAMIENTO DE VOCABULARIO
        ----------------------------------------------------------------- */}
        {ejercicioActual.tipo === 'emparejamiento' && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Conecta cada término en inglés con su significado:
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                {ejercicioActual.pares.map((par) => {
                  const resuelto = paresResueltos.includes(par.id);
                  const seleccionado = seleccionIzquierda?.id === par.id;
                  return (
                    <button
                      key={par.id}
                      disabled={resuelto}
                      onClick={() => {
                        setSeleccionIzquierda(par);
                        reproducirAudio(par.en, 0.85);
                      }}
                      className={`w-full p-4 rounded-2xl border-2 font-bold text-left transition-all flex items-center justify-between ${
                        resuelto
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700 opacity-60 cursor-default'
                          : seleccionado
                          ? 'bg-blue-50 border-blue-600 text-blue-900 shadow-sm'
                          : 'bg-white border-slate-200 hover:border-blue-400 text-slate-800 cursor-pointer'
                      }`}
                    >
                      <span>{par.en}</span>
                      <Volume2 className="w-4 h-4 text-slate-400" />
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3">
                {opcionesDerechaMezcladas.map((par) => {
                  const resuelto = paresResueltos.includes(par.id);
                  const esError = errorEmparejamiento === par.id;
                  return (
                    <button
                      key={par.id}
                      disabled={resuelto}
                      onClick={() => manejarClicDerecha(par)}
                      className={`w-full p-4 rounded-2xl border-2 font-semibold text-left transition-all ${
                        resuelto
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-700 opacity-60 cursor-default'
                          : esError
                          ? 'bg-rose-50 border-rose-500 text-rose-800'
                          : 'bg-white border-slate-200 hover:border-blue-400 text-slate-700 cursor-pointer'
                      }`}
                    >
                      {par.es}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* -----------------------------------------------------------------
            4. CONSTRUCCIÓN Y TRADUCCIÓN ACTIVA
        ----------------------------------------------------------------- */}
        {ejercicioActual.tipo === 'construccion' && (
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              {ejercicioActual.subtipo === 'escritura'
                ? 'Traduce al inglés la siguiente oración:'
                : 'Ordena las palabras para formar la oración:'}
            </h2>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-6 shadow-sm flex items-center gap-3">
              <button
                onClick={() => reproducirAudio(ejercicioActual.audioTexto, 0.85)}
                className="bg-blue-700 hover:bg-blue-800 text-white p-3.5 rounded-xl shadow-sm cursor-pointer shrink-0"
              >
                <Volume2 className="w-6 h-6" />
              </button>
              <button
                onClick={() => reproducirAudio(ejercicioActual.audioTexto, 0.55)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2.5 rounded-xl text-xs font-bold cursor-pointer shrink-0"
              >
                0.55x
              </button>
              <p className="text-lg font-semibold text-slate-800 ml-2">
                {ejercicioActual.fraseOrigen}
              </p>
            </div>

            {ejercicioActual.subtipo === 'escritura' ? (
              <textarea
                rows={3}
                value={textoEscrito}
                onChange={(e) => setTextoEscrito(e.target.value)}
                disabled={estadoRespuesta !== null}
                placeholder="Escribe tu traducción en inglés..."
                className="w-full bg-white border-2 border-slate-300 focus:border-blue-600 focus:outline-none rounded-2xl p-4 text-lg font-medium text-slate-800 resize-none"
              />
            ) : (
              <div>
                <div className="min-h-[76px] bg-white border-2 border-dashed border-slate-300 rounded-2xl p-3 mb-6 flex flex-wrap gap-2 items-center">
                  {palabrasElegidas.length === 0 && (
                    <span className="text-slate-400 text-sm px-2">
                      Toca las fichas de abajo para armar la frase...
                    </span>
                  )}
                  {palabrasElegidas.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() =>
                        !estadoRespuesta &&
                        setPalabrasElegidas(palabrasElegidas.filter((_, i) => i !== idx))
                      }
                      className="bg-blue-50 border border-blue-300 text-blue-900 font-semibold px-3.5 py-2 rounded-xl hover:bg-blue-100 cursor-pointer"
                    >
                      {item.palabra}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5 justify-center">
                  {ejercicioActual.opciones.map((palabra, idx) => {
                    const usada = palabrasElegidas.some((p) => p.idxOriginal === idx);
                    return (
                      <button
                        key={idx}
                        disabled={usada || estadoRespuesta !== null}
                        onClick={() =>
                          !estadoRespuesta &&
                          setPalabrasElegidas([...palabrasElegidas, { palabra, idxOriginal: idx }])
                        }
                        className={`px-4 py-2.5 rounded-xl font-semibold border transition-all ${
                          usada
                            ? 'bg-slate-200 border-slate-200 text-transparent cursor-default'
                            : 'bg-white border-slate-300 text-slate-800 hover:border-blue-500 hover:bg-blue-50 cursor-pointer shadow-xs'
                        }`}
                      >
                        {palabra}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* -----------------------------------------------------------------
            5. CAZADOR DE ERRORES (PROOFREADING UNIVERSITARIO)
        ----------------------------------------------------------------- */}
        {ejercicioActual.tipo === 'errores' && (
          <div>
            <span className="inline-block text-xs font-bold text-rose-700 bg-rose-100 px-3 py-1 rounded-full mb-2">
              {ejercicioActual.contexto}
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Toca la palabra que tiene un error gramatical:
            </h2>
            <p className="text-sm text-slate-500 mb-6">
              Analiza cada palabra de la oración como un revisor académico.
            </p>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
              <div className="flex flex-wrap gap-2.5">
                {ejercicioActual.oracion.split(' ').map((palabra, idx) => {
                  const esLaIncorrecta = idx === ejercicioActual.indiceError;
                  const fueTocada = idx === indicePalabraTocada;

                  let estiloBoton =
                    'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-500 hover:bg-blue-50 cursor-pointer';

                  if (estadoRespuesta) {
                    if (esLaIncorrecta) {
                      estiloBoton = 'bg-rose-600 border-rose-600 text-white shadow-sm';
                    } else if (fueTocada) {
                      estiloBoton = 'bg-amber-100 border-amber-400 text-amber-900';
                    } else {
                      estiloBoton = 'bg-slate-50 border-slate-200 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={estadoRespuesta !== null}
                      onClick={() => seleccionarPalabraError(idx)}
                      className={`px-4 py-2.5 rounded-xl border-2 text-lg font-bold transition-all ${estiloBoton}`}
                    >
                      {palabra}
                    </button>
                  );
                })}
              </div>

              {estadoRespuesta && (
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold uppercase text-emerald-700">
                      Oración Corregida:
                    </span>
                    <p className="text-base font-bold text-slate-900 mt-0.5">
                      {ejercicioActual.oracionCorregida}
                    </p>
                  </div>
                  <button
                    onClick={() => reproducirAudio(ejercicioActual.oracionCorregida, 0.85)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white p-3 rounded-xl cursor-pointer shrink-0"
                    title="Escuchar forma correcta"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* -----------------------------------------------------------------
            6. CLASIFICADOR DE BALANCE CONTABLE (ESTACIÓN DE CONTABILIDAD)
        ----------------------------------------------------------------- */}
        {ejercicioActual.tipo === 'clasificador_contable' && (
          <div>
            <span className="inline-block text-xs font-bold text-cyan-800 bg-cyan-100 px-3 py-1 rounded-full mb-2">
              Balance General · Clasificación de Cuentas
            </span>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              ¿A qué grupo del Balance pertenece esta cuenta?
            </h2>

            <div className="bg-white border border-slate-200 rounded-3xl p-6 mb-6 shadow-sm flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-slate-400 uppercase">Cuenta Contable</div>
                <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                  {ejercicioActual.cuenta}
                </h3>
                <p className="text-sm text-slate-500 mt-1">{ejercicioActual.traduccion}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => reproducirAudio(ejercicioActual.cuenta, 0.85)}
                  className="bg-cyan-700 hover:bg-cyan-800 text-white p-3.5 rounded-xl cursor-pointer"
                  title="Escuchar pronunciación"
                >
                  <Volume2 className="w-6 h-6" />
                </button>
                <button
                  onClick={() => reproducirAudio(ejercicioActual.cuenta, 0.55)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2.5 rounded-xl text-xs font-bold cursor-pointer"
                >
                  0.55x
                </button>
              </div>
            </div>

            <div className="grid gap-3">
              {ejercicioActual.opciones.map((opcion) => {
                const elegida = categoriaContableElegida === opcion;
                const esLaCorrecta = opcion === ejercicioActual.categoriaCorrecta;

                let estilo =
                  'bg-white border-slate-200 hover:border-cyan-600 hover:bg-cyan-50/50 text-slate-800 cursor-pointer';

                if (estadoRespuesta) {
                  if (esLaCorrecta) {
                    estilo = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                  } else if (elegida) {
                    estilo = 'bg-rose-50 border-rose-500 text-rose-900';
                  } else {
                    estilo = 'bg-slate-50 border-slate-200 text-slate-400';
                  }
                }

                return (
                  <button
                    key={opcion}
                    disabled={estadoRespuesta !== null}
                    onClick={() => evaluarCategoriaContable(opcion)}
                    className={`w-full p-4 rounded-2xl border-2 font-bold text-left text-base transition-all flex items-center justify-between ${estilo}`}
                  >
                    <span>{opcion}</span>
                    {estadoRespuesta && esLaCorrecta && (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    )}
                    {estadoRespuesta && elegida && !esLaCorrecta && (
                      <XCircle className="w-5 h-5 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Barra inferior de retroalimentación y avance infinito */}
      <footer
        className={`border-t px-4 py-5 transition-colors ${
          estadoRespuesta === 'correcto'
            ? 'bg-emerald-50 border-emerald-200'
            : estadoRespuesta === 'incorrecto'
            ? 'bg-rose-50 border-rose-200'
            : 'bg-white border-slate-200'
        }`}
      >
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1">
            {estadoRespuesta === 'correcto' && (
              <div className="flex items-start gap-3 text-emerald-900">
                <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-lg">
                    ¡Nivel {nivelEnCurso} superado!
                  </h4>
                  <p className="text-sm text-emerald-800 mt-0.5">{ejercicioActual.tipProfesor}</p>
                </div>
              </div>
            )}

            {estadoRespuesta === 'incorrecto' && (
              <div className="flex items-start gap-3 text-rose-900">
                <XCircle className="w-7 h-7 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-extrabold text-lg">Revisa este detalle:</h4>
                  <p className="text-sm text-rose-800 mt-0.5">{ejercicioActual.tipProfesor}</p>
                </div>
              </div>
            )}
          </div>

          <div className="shrink-0">
            {!estadoRespuesta &&
              ejercicioActual.tipo !== 'emparejamiento' &&
              ejercicioActual.tipo !== 'errores' &&
              ejercicioActual.tipo !== 'clasificador_contable' && (
                <button
                  onClick={verificarRespuesta}
                  disabled={!botonHabilitado}
                  className={`w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold transition-all ${
                    botonHabilitado
                      ? 'bg-blue-700 hover:bg-blue-800 text-white shadow-sm cursor-pointer'
                      : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  }`}
                >
                  Comprobar
                </button>
              )}

            {estadoRespuesta === 'correcto' && (
              <button
                onClick={avanzarSiguienteNivelInfinito}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Siguiente Nivel ({nivelEnCurso + 1})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {estadoRespuesta === 'incorrecto' && (
              <button
                onClick={reintentarMismoNivel}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Intentar de nuevo</span>
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}