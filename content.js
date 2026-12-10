// ============================================================
// 📝 EDITA AQUÍ TUS DATOS (CONFIG) Y LOS TEXTOS (T)
// ============================================================
export const CONFIG = {
  names: ["Pablo", "María José"], // 👈 Nombres de los novios
  date: "2027-04-03T12:00:00",                 // 👈 Fecha y hora (ISO) del evento
  location: "Écija",                          // 👈 Localidad de la boda
  ceremony: { name: "", address: "" },       // 👈 Lugar y dirección de la ceremonia
  banquet: { name: "", address: "" },        // 👈 Lugar y dirección de la celebración
  formEndpoint: "https://api.web3forms.com/submit",
  web3formsKey: "3f0026c6-7c7a-4d52-918b-c0ad3d0f414c",
  iban: "",                                   // 👈 Tu IBAN
  bizum: "",                                  // 👈 Tu Bizum
  giftListUrl: "",                            // 👈 Enlace a lista de bodas (opcional)
  music: "At Last (Remastered).mp3",                         // 👈 Archivo en /public (tienes que añadirlo)
  rsvpDeadline: "",
  hotels: [],                                 // 👈 Añade aquí los alojamientos
  photos: [],                                 // 👈 Añade aquí las fotos
};

export const T = {
  es: {
    nav: { when: "Dónde", how: "Cómo llegar", schedule: "Programa", rsvp: "Confirmar", stay: "Alojamiento", faq: "Preguntas", gallery: "Galería", gifts: "Regalos" },
    hero: { kicker: "Nos casamos", dateText: "Écija · 3 de abril de 2027", cta: "Confirmar asistencia", d: "días", h: "horas", m: "min", s: "seg" },
    when: { title: "Cuándo y dónde", ceremony: "Ceremonia", banquet: "Celebración", time: "", time2: "", date: "3 de abril de 2027", pending: "Información por confirmar" },
    how: { title: "Cómo llegar", car: "En coche", carText: "Información por confirmar.", bus: "Autobús", busText: "Información por confirmar.", gmaps: "Abrir en Google Maps", waze: "Abrir en Waze" },
    schedule: { title: "Programa del día", items: [], pending: "El programa se anunciará próximamente." },
    rsvp: { title: "Confirma tu asistencia", subject: "Nueva confirmación de asistencia", intro: "Una respuesta por unidad familiar", contact: "Nombre del contacto principal", email: "Email de contacto", attending: "¿Asistiréis?", yes: "Sí, ahí estaremos", no: "No podremos ir", guests: "Asistentes", guest: "Asistente", name: "Nombre completo", role: "Relación", roleNone: "Ninguna (soy yo)", rolePartner: "Pareja", roleChild: "Hijo/a", roleOther: "Otra", roleDetails: "Escribe la relación", kidsMenu: "¿Necesita menú infantil?", kidsMenuNo: "No", kidsMenuYes: "Sí", diet: "¿Tienes alergias o restricciones alimentarias?", noAllergies: "Ninguna", hasAllergies: "Sí", dietDetails: "Indica cuáles", add: "Añadir asistente", remove: "Quitar", bus: "Autobús", busOut: "Ida · 11:00", busReturnNone: "No necesito vuelta", busReturn22: "Vuelta · 22:00", busReturn00: "Vuelta · 00:00", msg: "Mensaje (opcional)", songs: "¿Qué canciones os gustaría escuchar? (opcional)", songsPlaceholder: "Escribe una o varias canciones", send: "Enviar confirmación", sending: "Enviando…", ok: "¡Gracias! Hemos recibido vuestra respuesta.", err: "No se pudo enviar. Inténtalo de nuevo.", required: "Rellena el nombre y el email." },
    stay: { title: "Alojamiento", dist: "del evento", visit: "Ver web", pending: "Próximamente añadiremos recomendaciones de alojamiento." },
    faq: { title: "Preguntas frecuentes", items: [
      { q: "¿Cuál es el código de vestimenta?", a: "Cóctel elegante. Os recomendamos calzado cómodo para el jardín." },
      { q: "¿Se permiten niños?", a: "¡Por supuesto! Indícalo en el formulario para que les preparemos menú." },
      { q: "¿Hasta cuándo puedo confirmar?", a: "Hasta el 1 de mayo de 2027." },
      { q: "¿Habrá aparcamiento?", a: "Sí, gratuito en ambos lugares." } ] },
    gallery: { title: "Nuestra historia", pending: "Próximamente añadiremos fotos." },
    gifts: { title: "Regalos", text: "Vuestra presencia es nuestro mejor regalo. Próximamente añadiremos la información.", copy: "Copiar IBAN", copied: "¡Copiado!", list: "Ver lista de bodas", pending: "Información por confirmar." },
    footer: "Con cariño, ",
  },
  en: {
    nav: { when: "Where", how: "Getting there", schedule: "Schedule", rsvp: "RSVP", stay: "Stay", faq: "FAQ", gallery: "Gallery", gifts: "Gifts" },
    hero: { kicker: "We're getting married", dateText: "Écija · Date to be confirmed", cta: "RSVP now", d: "days", h: "hours", m: "min", s: "sec" },
    when: { title: "When & where", ceremony: "Ceremony", banquet: "Celebration", time: "", time2: "", date: "Date to be confirmed", pending: "Information to be confirmed" },
    how: { title: "Getting there", car: "By car", carText: "Information to be confirmed.", bus: "Shuttle bus", busText: "Information to be confirmed.", gmaps: "Open in Google Maps", waze: "Open in Waze" },
    schedule: { title: "Schedule", items: [], pending: "The schedule will be announced soon." },
    rsvp: { title: "RSVP", subject: "New attendance confirmation", intro: "One reply per family, before", contact: "Main contact name", email: "Contact email", attending: "Will you attend?", yes: "Yes, we'll be there", no: "Sorry, we can't make it", guests: "Guests", guest: "Guest", name: "Full name", role: "Relationship", roleNone: "None: this is me", rolePartner: "Partner", roleChild: "Child", roleOther: "Other", roleDetails: "Write the relationship", kidsMenu: "Does this guest need a children's menu?", kidsMenuNo: "No", kidsMenuYes: "Yes", diet: "Do you have any allergies or dietary restrictions?", noAllergies: "None", hasAllergies: "Yes", dietDetails: "Please specify", add: "Add guest", remove: "Remove", bus: "Shuttle bus", busOut: "Outbound · 11:00", busReturnNone: "No return needed", busReturn22: "Return · 22:00", busReturn00: "Return · 00:00", msg: "Message (optional)", songs: "Which songs would you like to hear? (optional)", songsPlaceholder: "Suggest one or more songs", send: "Send RSVP", sending: "Sending…", ok: "Thank you! We received your reply.", err: "Could not send. Please try again.", required: "Please fill in name and email." },
    stay: { title: "Where to stay", dist: "from the venue", visit: "Visit website", pending: "Accommodation recommendations will be added soon." },
    faq: { title: "FAQ", items: [
      { q: "What is the dress code?", a: "Cocktail attire. Comfortable shoes are recommended for the garden." },
      { q: "Are children welcome?", a: "Of course! Let us know in the form so we can prepare a kids' menu." },
      { q: "When is the RSVP deadline?", a: "May 1, 2027." },
      { q: "Is there parking?", a: "Yes, free at both venues." } ] },
    gallery: { title: "Our story", pending: "Photos will be added soon." },
    gifts: { title: "Gifts", text: "Your presence is our greatest gift. More information will be added soon.", copy: "Copy IBAN", copied: "Copied!", list: "View gift list", pending: "Information to be confirmed." },
    footer: "With love, ",
  },
};
