import { useState } from "react";
import logo from "../assets/dmlogo.png";
import AudioComparison from "./AudioComparison.jsx";
import MixMasteringPromotion from "./MixMasteringPromotion.jsx";
import ProjectForm from "./ProjectForm.jsx";

const homeUrl = "https://damtaro.com/";
const reviewMessage = "REVISAMOS TU PROYECTO GRATIS · 20 MIN EN VIVO";
const socialLinks = [
  ["Spotify", "https://open.spotify.com/artist/5M4tbWb5P8liGHg6OTBkoU"],
  ["YouTube", "https://www.youtube.com/@Damtaromusic?sub_confirmation=1"],
  ["Instagram", "https://www.instagram.com/damtaro_music/"],
];

const process = [
  ["Describe tu proyecto", "Indica el estado del tema, cuántos stems tienes y qué quieres mejorar."],
  ["Confirma el alcance", "Revisamos los archivos por WhatsApp y acordamos el trabajo."],
  ["Escucha la primera versión", "Revisa cómo suena el tema antes de la entrega definitiva."],
];

const faq = [
  ["¿Qué necesito para consultar por mi proyecto?", "Indica si tienes el proyecto FLP, los stems exportados y alguna referencia. Así podremos confirmar qué archivos hacen falta."],
  ["¿Qué pasa si tengo más de 10 stems?", "Indícalo en la solicitud para revisar el alcance antes de confirmar el trabajo."],
  ["¿Cuándo recibiré la entrega?", "La fecha se acuerda después de revisar el estado del proyecto y los archivos disponibles."],
];

const preparation = [
  ["sliders", "Plugins gratuitos", "FL Studio y herramientas gratuitas. Te facilitamos los enlaces necesarios."],
  ["disc", "2 revisiones de mastering", "Incluidas sobre la primera versión de escucha."],
  ["audio", "Tu producción, nuestra base", "Trabajamos sobre una canción existente, no desde cero."],
  ["folder", "Proyecto compatible", "Revisamos los plugins y requisitos antes de comenzar."],
];

// Lucide artwork. See public/mix-mastering-icon-license.txt.
const engineeringIcons = {
  sliders: <path d="M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4" />,
  audio: <path d="M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3" />,
  disc: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="2" /><path d="M7 12a5 5 0 0 1 5-5m0 10a5 5 0 0 0 5-5" /></>,
  folder: <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1M3 7v12a1 1 0 0 0 1 1h15a2 2 0 0 0 2-1.5l2-6A1 1 0 0 0 22 11H7a2 2 0 0 0-2 1.5L3 19" />,
};

const engineeringStages = [
  {
    number: "01",
    title: "Production Arrangement",
    subtitle: "Arreglos y corrección técnica",
    description: "Intervención directa en tu proyecto FL Studio.",
    icon: "sliders",
    points: [
      "Corrección de errores de producción y balance tonal.",
      "Ecualización, compresión y saturación armónica.",
      "Optimización de instrumentos y estructura.",
      "Procesamiento con herramientas nativas y plugins gratuitos.",
    ],
  },
  {
    number: "02",
    title: "Mix Engineering",
    subtitle: "Mezcla y procesamiento",
    description: "Construcción de una imagen sonora equilibrada.",
    icon: "audio",
    points: [
      "Balance espectral y control dinámico.",
      "Compresión, ecualización y saturación.",
      "Profundidad estéreo y percepción psicoacústica.",
      "Coloración y emulación de carácter analógico mediante plugins.",
    ],
  },
  {
    number: "03",
    title: "Mastering Engineering",
    subtitle: "Finalización y control de calidad",
    description: "Preparación técnica de la versión final.",
    icon: "disc",
    points: [
      "Control de loudness integrado (LUFS).",
      "Medición RMS y control de picos True Peak.",
      "Ecualización tonal y control de dinámica.",
      "Verificación de compatibilidad y exportación final.",
    ],
  },
];

function EngineeringIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {engineeringIcons[name]}
    </svg>
  );
}

function ReviewTicker() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="mm-ticker" data-paused={paused}>
      <p className="mm-ticker-message">{reviewMessage}</p>
      <div className="mm-ticker-window" aria-hidden="true">
        <div className="mm-ticker-track">
          {[0, 1].map((group) => (
            <div className="mm-ticker-group" key={group}>
              {[0, 1, 2, 3].map((repeat) => <span key={repeat}>{reviewMessage}</span>)}
            </div>
          ))}
        </div>
      </div>
      <button className="mm-ticker-toggle" type="button" onClick={() => setPaused(!paused)}>
        {paused ? "Reanudar" : "Pausar"}
      </button>
    </div>
  );
}

function MixMasteringFooter() {
  return (
    <footer className="mm-footer">
      <div className="mm-wrap">
        <div className="mm-footer-grid">
          <div className="mm-footer-brand">
            <img className="mm-logo" src={logo} width="2000" height="800" alt="DAMTARO" />
            <p>Producción musical, licensing y servicios creativos.</p>
            <a href={homeUrl}>Descubre más de DAMTARO</a>
          </div>
          <nav aria-label="Redes oficiales de DAMTARO">
            <h2>Redes oficiales</h2>
            <ul>
              {socialLinks.map(([name, url]) => (
                <li key={name}><a href={url} target="_blank" rel="noopener noreferrer">{name}</a></li>
              ))}
            </ul>
          </nav>
          <section aria-labelledby="mm-footer-legal">
            <h2 id="mm-footer-legal">Información legal</h2>
            <ul>
              <li>Política de privacidad</li>
              <li>Términos y condiciones</li>
              <li>Información legal aplicable</li>
            </ul>
            <p className="mm-legal-status">Enlaces pendientes para este servicio.</p>
          </section>
        </div>
        <p className="mm-copyright">© DAMTARO 2026. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default function MixMasteringApp() {
  return (
    <>
      <header className="mm-wrap mm-header">
        <a className="mm-header-brand" href={homeUrl} aria-label="Volver a DAMTARO">
          <img className="mm-logo" src={logo} width="2000" height="800" alt="DAMTARO" />
        </a>
        <a className="mm-button mm-header-link" href="#proyecto">
          Consultar mi proyecto <span aria-hidden="true">→</span>
        </a>
      </header>
      <ReviewTicker />

      <main>
        <section className="mm-hero" aria-labelledby="mm-hero-title">
          <div className="mm-wrap mm-hero-grid">
            <div className="mm-hero-copy">
              <p className="mm-kicker">DAMTARO · Servicio de estudio</p>
              <h1 id="mm-hero-title">Mix &amp;<br />Mastering</h1>
              <p className="mm-intro">Mejoramos tu producción existente en FL Studio. Cuando el tema lo necesita, te proponemos ajustes en la selección de sonidos, la tonalidad, los niveles, la coherencia musical, los arreglos o la estructura. Aplicamos esos cambios con tu conocimiento y aprobación. La mezcla y el mastering forman parte de ese proceso de mejora.</p>
            </div>
            <section className="mm-benefits" aria-labelledby="mm-benefits">
              <h2 id="mm-benefits">Ingeniería de sonido para tu producción</h2>
              <ol className="mm-engineering-stages" role="list">
                {engineeringStages.map(({ number, title, subtitle, description, icon, points }) => (
                  <li key={number}>
                    <div className="mm-engineering-heading">
                      <span className="mm-engineering-number" aria-hidden="true">{number}</span>
                      <h3 lang="en">{title}</h3>
                      <EngineeringIcon name={icon} />
                    </div>
                    <p className="mm-engineering-subtitle">{subtitle}</p>
                    <p className="mm-engineering-description">{description}</p>
                    <ul>
                      {points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </li>
                ))}
              </ol>
              <p className="mm-engineering-delivery">
                <EngineeringIcon name="folder" />
                <span>FLP corregido + archivos finales + notas técnicas.</span>
              </p>
            </section>
            <div className="mm-hero-action">
              <a className="mm-button" href="#proyecto">Consultar mi proyecto</a>
              <p>Revisión gratuita de 20 minutos en vivo.</p>
            </div>
          </div>
        </section>

        <AudioComparison />
        <MixMasteringPromotion />

        <section className="mm-wrap mm-section" aria-labelledby="mm-process">
          <h2 id="mm-process">Cómo contratar</h2>
          <ol className="mm-steps">
            {process.map(([title, description]) => (
              <li key={title}><h3>{title}</h3><p>{description}</p></li>
            ))}
          </ol>
        </section>

        <section className="mm-wrap mm-section mm-preparation" aria-labelledby="mm-conditions">
          <h2 id="mm-conditions">Antes de comenzar</h2>
          <ul className="mm-preparation-list" role="list">
            {preparation.map(([icon, title, description]) => (
              <li key={title}>
                <EngineeringIcon name={icon} />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="mm-wrap mm-section mm-split" aria-labelledby="mm-faq">
          <h2 id="mm-faq">Preguntas frecuentes</h2>
          <div>
            {faq.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
          </div>
        </section>

        <section className="mm-wrap mm-section mm-split" id="proyecto" aria-labelledby="mm-project">
          <div>
            <p className="mm-kicker">Consulta de proyecto</p>
            <h2 id="mm-project">Cuéntame qué estás produciendo</h2>
            <p>Cuéntame en qué etapa está tu canción para solicitar una revisión gratuita de 20 minutos.</p>
          </div>
          <ProjectForm />
        </section>
      </main>

      <MixMasteringFooter />
    </>
  );
}
