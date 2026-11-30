import { useEffect, useState } from "react";

const cycleSeconds = 48 * 60 * 60;

function secondsUntilUpdate(now) {
  // Use the Unix epoch as the shared origin for every 48-hour cycle.
  return cycleSeconds - (Math.floor(now / 1000) % cycleSeconds);
}

function useRemainingSeconds() {
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    const sentAt = performance.now();
    let interval;

    function startClock(referenceTime, measuredAt) {
      function update() {
        setRemaining(secondsUntilUpdate(referenceTime + performance.now() - measuredAt));
      }

      update();
      interval = window.setInterval(update, 1000);
    }

    function startFromDeviceClock() {
      startClock(Date.now(), performance.now());
    }

    const requestTimeout = window.setTimeout(() => {
      controller.abort();
      startFromDeviceClock();
    }, 8000);

    async function synchronize() {
      try {
        const response = await fetch(window.location.href, {
          method: "HEAD",
          cache: "no-store",
          signal: controller.signal,
        });
        if (controller.signal.aborted) return;
        const receivedAt = performance.now();
        const serverDate = Date.parse(response.headers.get("Date"));
        const age = Number(response.headers.get("Age"));
        if (!response.ok || !Number.isFinite(serverDate)) {
          startFromDeviceClock();
          return;
        }

        const responseTime = serverDate + (Number.isFinite(age) && age > 0 ? age * 1000 : 0);
        const estimatedNow = responseTime + (receivedAt - sentAt) / 2;

        startClock(estimatedNow, receivedAt);
      } catch {
        if (!controller.signal.aborted) startFromDeviceClock();
      } finally {
        window.clearTimeout(requestTimeout);
      }
    }

    synchronize();
    return () => {
      controller.abort();
      window.clearTimeout(requestTimeout);
      window.clearInterval(interval);
    };
  }, []);

  return remaining;
}

export default function MixMasteringPromotion() {
  const remaining = useRemainingSeconds();
  const timeUnits = [
    ["Horas", Math.floor(remaining / 3600)],
    ["Minutos", Math.floor(remaining / 60) % 60],
    ["Segundos", remaining % 60],
  ];

  return (
    <section className="mm-wrap mm-section" aria-labelledby="mm-offer">
      <div className="mm-price">
        <div>
          <h2 id="mm-offer" className="mm-kicker">Precio promocional</h2>
          <p className="mm-amount">$120 <span>USD</span></p>
          <p>Por Single</p>
        </div>
        <div className="mm-promotion-timing">
          <p id="mm-countdown-label">Próxima actualización</p>
          <dl className="mm-countdown" aria-labelledby="mm-countdown-label" aria-busy={remaining === null}>
            {timeUnits.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{remaining === null ? "—" : String(value).padStart(2, "0")}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mm-payments">
          <div>
            <h3>Pago inicial</h3>
            <p className="mm-payment-amount">70 % = $84 USD</p>
            <p>Para reservar e iniciar el trabajo.</p>
          </div>
          <div>
            <h3>Pago final</h3>
            <p className="mm-payment-amount">30 % = $36 USD</p>
            <p>Al finalizar el trabajo, antes de la entrega definitiva.</p>
          </div>
        </div>
        <div className="mm-price-action">
          <a className="mm-button" href="https://damtarooff.gumroad.com/l/hvxdgc" target="_blank" rel="noopener noreferrer">
            COMPRAR AHORA <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
