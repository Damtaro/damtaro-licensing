import { useState } from "react";

const whatsappNumber = "593999164349";

export default function ProjectForm() {
  const [canSchedule, setCanSchedule] = useState(false);
  const [budget, setBudget] = useState("");
  const [openedWhatsApp, setOpenedWhatsApp] = useState(false);

  function handleChange(event) {
    setCanSchedule(event.currentTarget.matches(":valid"));
    if (event.target.name === "budget") setBudget(event.target.value);
    setOpenedWhatsApp(false);
  }

  function continueToWhatsApp(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (!event.currentTarget.reportValidity() || form.get("budget") !== "yes") return;

    const message = [
      "¡Hola, DAMTARO! 👋",
      "",
      "Quiero agendar mi revisión gratuita de 20 minutos para mi proyecto musical.",
      "",
      `🎧 Nombre: ${form.get("name").trim()}`,
      `🌎 País: ${form.get("country").trim()}`,
      `🎹 Software: ${form.get("software").trim()}`,
      `🎵 Estado de mi canción: ${form.get("stage").trim()}`,
      `📅 Fecha prevista de lanzamiento: ${form.get("releaseDate")}`,
      "💰 Confirmo que conozco el precio promocional de $120 USD y que estoy considerando contratar el servicio.",
      "",
      "Me gustaría conocer los horarios disponibles para realizar la revisión. ¡Gracias!",
    ].join("\n");

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setOpenedWhatsApp(true);
  }

  return (
    <form className="mm-form" onChange={handleChange} onSubmit={continueToWhatsApp} aria-describedby="mm-contact-status">
      <div className="mm-fields">
        <label>Tu nombre<input name="name" autoComplete="name" required pattern=".*\S.*" maxLength="100" /></label>
        <label>País<input name="country" autoComplete="country-name" required pattern=".*\S.*" maxLength="100" /></label>
        <label>Software<input name="software" required pattern=".*\S.*" maxLength="100" /></label>
        <label>Estado de tu canción<input name="stage" required pattern=".*\S.*" maxLength="120" /></label>
        <label>Fecha prevista de lanzamiento<input name="releaseDate" type="date" required /></label>
        <label>¿Cuentas con el presupuesto promocional de $120 USD y estás considerando contratar el servicio?
          <select name="budget" defaultValue="" required>
            <option value="" disabled>Selecciona una opción</option>
            <option value="yes">Sí</option>
            <option value="no">No</option>
          </select>
        </label>
      </div>
      <p id="mm-contact-status" role="status">
        {budget === "no"
          ? "La revisión gratuita está disponible para quienes cuentan con el presupuesto promocional de $120 USD y están considerando contratar el servicio."
          : openedWhatsApp
            ? "Se ha abierto WhatsApp con tu solicitud preparada. Envía el mensaje para que podamos coordinar tu revisión gratuita."
            : "WhatsApp abrirá un borrador con estos datos para que puedas revisarlo y enviarlo."}
      </p>
      <button className="mm-button" type="submit" disabled={!canSchedule || budget !== "yes"}>
        AGENDAR MI REVISIÓN POR WHATSAPP
      </button>
    </form>
  );
}
