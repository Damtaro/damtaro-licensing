import { useRef, useState } from "react";

// Add approved exports of the same project and musical passage together.
const samples = [
  {
    id: "original",
    label: "ANTES · Producción original",
    title: "Sonido sin pulir",
    description: "Una producción que todavía necesita definición, equilibrio y control técnico. Falta de definición en frecuencias, desequilibrios dinámicos y elementos que compiten entre sí pueden restar impacto al resultado final.",
    name: "audio original",
    source: "/audio/produccion-antes.mp3",
  },
  {
    id: "final",
    label: "DESPUÉS · Producción mejorada",
    title: "Sonido definido",
    description: "Una experiencia sonora más cálida, definida y envolvente. Trabajamos el balance tonal mediante ecualización, control dinámico con compresión, gestión de armónicos, profundidad y percepción espacial, aplicando criterios psicoacústicos según las necesidades de cada producción.",
    name: "audio final",
    source: "/audio/produccion-despues.mp3",
  },
];

const techniques = [
  ["sliders", "Ecualización", "Balance espectral y separación de frecuencias."],
  ["scan", "Compresión", "Control dinámico y consistencia."],
  ["waveform", "Armónicos", "Carácter, densidad y textura tonal."],
  ["headset", "Psicoacústica", "Percepción espacial, profundidad y balance."],
];

// Lucide icon artwork. See public/mix-mastering-icon-license.txt.
const iconPaths = {
  lines: "M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3",
  sliders: "M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4",
  scan: "M4 7V4a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3m0 10v3a1 1 0 0 1-1 1h-3m-8 0H5a1 1 0 0 1-1-1v-3M7 12h10",
  waveform: "M2 12h2a2 2 0 0 0 2-2V8a2 2 0 0 1 4 0v8a2 2 0 0 0 4 0V8a2 2 0 0 1 4 0v2a2 2 0 0 0 2 2h2",
  headset: "M3 14v-3a9 9 0 0 1 18 0v3M3 14h2a2 2 0 0 1 2 2v2a2 2 0 0 1-4 0v-4zm18 0h-2a2 2 0 0 0-2 2v2a2 2 0 0 0 4 0v-4zm0 4v2a2 2 0 0 1-2 2h-5",
  play: "M6 4l14 8-14 8V4z",
  pause: "M9 5v14M15 5v14",
};

function AudioIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  );
}

function formatTime(seconds) {
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
}

function SampleCard({ sample, onPlaybackRequest }) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [position, setPosition] = useState(0);
  const [failed, setFailed] = useState(false);
  const [message, setMessage] = useState("");
  const { id, label, title, description, name, source } = sample;
  const available = Boolean(source) && !failed;

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio || !available) return;

    if (!audio.paused) {
      audio.pause();
      return;
    }
    setMessage("");
    onPlaybackRequest(audio);
    try {
      await audio.play();
    } catch (error) {
      if (error.name !== "AbortError") setMessage("No se pudo reproducir la muestra.");
    }
  }

  function seek(target) {
    audioRef.current.currentTime = target;
    setPosition(target);
  }

  return (
    <article className="mm-audio-card" data-sample={id} aria-labelledby={`mm-sample-${id}`}>
      <div className="mm-demo-card-header">
        <p className="mm-demo-label">{label}</p>
        <span className="mm-demo-icon"><AudioIcon name="lines" /></span>
      </div>
      <h3 id={`mm-sample-${id}`}>{title}</h3>
      <p className="mm-demo-description">{description}</p>
      <div className="mm-demo-player">
        {source && (
          <audio
            ref={audioRef}
            src={source}
            preload="none"
            onPlay={(event) => {
              if (event.currentTarget.paused) return;
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onDurationChange={(event) => {
              const seconds = event.currentTarget.duration;
              setDuration(Number.isFinite(seconds) ? seconds : 0);
            }}
            onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)}
            onError={() => {
              setFailed(true);
              setPlaying(false);
              setMessage("La muestra no está disponible.");
            }}
          />
        )}
        <button
          className="mm-button mm-demo-play"
          type="button"
          disabled={!available}
          aria-describedby={`mm-sample-status-${id}`}
          onClick={togglePlayback}
        >
          <AudioIcon name={playing ? "pause" : "play"} />
          {playing ? "Pausar" : "Escuchar"} {name}
        </button>
        {available && duration > 0 && (
          <>
            <div className="mm-demo-progress">
              <span aria-hidden="true">{formatTime(position)}</span>
              <input type="range" min="0" max={duration} step="any" value={position} onChange={(event) => seek(event.currentTarget.valueAsNumber)} aria-label={`Posición del ${name}`} aria-valuetext={`${formatTime(position)} de ${formatTime(duration)}`} />
              <span aria-hidden="true">{formatTime(duration)}</span>
            </div>
            <button type="button" className="mm-demo-restart" onClick={() => seek(0)} aria-label={`Volver al inicio del ${name}`}>
              Volver al inicio
            </button>
          </>
        )}
        <p id={`mm-sample-status-${id}`} className="mm-audio-status" role="status">
          {source ? message : "Muestra pendiente de incorporación."}
        </p>
      </div>
    </article>
  );
}

export default function AudioComparison() {
  const activeAudio = useRef(null);

  function switchAudio(audio) {
    if (activeAudio.current !== audio) {
      activeAudio.current?.pause();
      activeAudio.current = audio;
    }
  }

  return (
    <section className="mm-wrap mm-section mm-audio-comparison" aria-labelledby="mm-audio">
      <h2 id="mm-audio">NUESTRO TRABAJO</h2>

      <div className="mm-audio-grid">
        {samples.map((sample) => <SampleCard key={sample.id} sample={sample} onPlaybackRequest={switchAudio} />)}
      </div>

      <ul className="mm-demo-techniques">
        {techniques.map(([icon, title, description]) => (
          <li key={title}>
            <AudioIcon name={icon} />
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
