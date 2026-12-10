// ============================================================
// 📝 EDITA AQUÍ TUS DATOS (CONFIG) Y LOS TEXTOS (T)
// ============================================================
export const CONFIG = {
  names: ["Pablo", "María José"], // 👈 Nombres de los novios
  date: "2027-04-03T12:00:00",                 // 👈 Fecha y hora (ISO) del evento
  location: "Écija",                          // 👈 Localidad de la boda
  venue: {
    name: "Finca Puerta de Hierro",                                // 👈 Nombre del lugar compartido
    address: "37.460441,-5.3429003",                             // 👈 Dirección o coordenadas del lugar
    googleMapsUrl: "https://www.google.es/maps/place/Finca+Puerta+de+Hierro/@37.460441,-5.3429003,897m/data=!3m2!1e3!4b1!4m6!3m5!1s0xd12beede0fea5c3:0x5ed8e05394b5158b!8m2!3d37.4604368!4d-5.34032!16s%2Fg%2F11fxx1x7w6?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D",                       // 👈 Enlace para compartir de Google Maps (opcional)
  },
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
    invitation: { open: "Abrir invitación", hint: "Pulsa para descubrir todos los detalles" },
    nav: { when: "Dónde", how: "Cómo llegar", schedule: "Programa", rsvp: "Confirmar", stay: "Alojamiento", faq: "Preguntas", gallery: "Galería", gifts: "Regalos", language: "Idioma", menuOpen: "Abrir menú", menuClose: "Cerrar menú" },
    hero: { kicker: "Nos casamos", dateText: "3 de abril de 2027", cta: "Confirmar asistencia", d: "días", h: "horas", m: "min", s: "seg" },
    when: { title: "Cuándo y dónde", event: "Ceremonia y celebración", ceremony: "Ceremonia", banquet: "Celebración", time: "", time2: "", date: "3 de abril de 2027 · 12:00", mapTitle: "Mapa de la ubicación de la boda", openMap: "Ver ubicación en Google Maps", pending: "Información por confirmar" },
    how: { title: "Cómo llegar", car: "En coche", carText: "Información por confirmar.", bus: "Autobús", busText: "Información por confirmar.", gmaps: "Abrir en Google Maps", waze: "Abrir en Waze" },
    schedule: { title: "Programa del día", items: [], pending: "El programa se anunciará próximamente." },
    rsvp: { title: "Confirma tu asistencia", subject: "Nueva confirmación de asistencia", intro: "Una respuesta por unidad familiar.", deadline: "Fecha límite:", contact: "Nombre del contacto principal", email: "Email de contacto", attending: "¿Asistiréis?", yes: "Sí, ahí estaremos", no: "No podremos ir", guests: "Asistentes", guest: "Asistente", name: "Nombre completo", role: "Relación", roleNone: "Soy yo", rolePartner: "Pareja", roleChild: "Hijo/a", roleOther: "Otra", roleDetails: "Escribe la relación", kidsMenu: "¿Necesita menú infantil?", kidsMenuNo: "No", kidsMenuYes: "Sí", diet: "¿Tiene este asistente alergias o restricciones alimentarias?", noAllergies: "Ninguna", hasAllergies: "Sí", dietDetails: "Indica cuáles", add: "Añadir asistente", remove: "Quitar", bus: "Autobús", busOutTitle: "Ida", busOut: "11:00", busOutNone: "No necesito ida", busReturnTitle: "Vuelta", busReturnNone: "No necesito vuelta", busReturn22: "22:00", busReturn00: "00:00", msg: "Mensaje (opcional)", songs: "¿Qué canciones os gustaría escuchar? (opcional)", song: "Canción", songPlaceholder: "Título o artista", addSong: "Añadir canción", send: "Enviar confirmación", sending: "Enviando…", ok: "¡Gracias! Hemos recibido vuestra respuesta.", err: "No se pudo enviar. Inténtalo de nuevo.", required: "Rellena el nombre y el email." },
    stay: { title: "Alojamiento", dist: "del evento", visit: "Ver web", pending: "Próximamente añadiremos recomendaciones de alojamiento." },
    faq: { title: "Preguntas frecuentes", items: [
      { q: "¿Cuál es el código de vestimenta?", a: "Cóctel elegante. Os recomendamos calzado cómodo para el jardín." },
      { q: "¿Se permiten niños?", a: "¡Por supuesto! Indícalo en el formulario para que les preparemos menú." },
      { q: "¿Cómo confirmo mi asistencia?", a: "Enviad una respuesta por unidad familiar mediante el formulario de esta web." },
      { q: "¿Hay aparcamiento?", a: "Sí, hay aparcamiento gratuito en el recinto." } ] },
    gallery: { title: "Nuestra historia", pending: "Próximamente añadiremos fotos." },
    gifts: { title: "Regalos", text: "Vuestra presencia es nuestro mejor regalo. Próximamente añadiremos la información.", copy: "Copiar IBAN", copied: "¡Copiado!", list: "Ver lista de bodas", pending: "Información por confirmar." },
    footer: "Con cariño, ",
    music: { play: "Reproducir música", pause: "Pausar música", unavailable: "Música no disponible", error: "No se ha podido cargar la música. Comprueba que el archivo esté en la carpeta public." },
  },
  en: {
    invitation: { open: "Open invitation", hint: "Tap or click to discover all the details" },
    nav: { when: "When & where", how: "Getting there", schedule: "Schedule", rsvp: "RSVP", stay: "Accommodation", faq: "FAQ", gallery: "Gallery", gifts: "Gifts", language: "Language", menuOpen: "Open menu", menuClose: "Close menu" },
    hero: { kicker: "We're getting married", dateText: "3 April 2027", cta: "RSVP now", d: "days", h: "hours", m: "mins", s: "secs" },
    when: { title: "When & where", event: "Ceremony & reception", ceremony: "Ceremony", banquet: "Reception", time: "", time2: "", date: "3 April 2027 · 12:00", mapTitle: "Map of the wedding venue", openMap: "View location on Google Maps", pending: "Information to be confirmed" },
    how: { title: "Getting there", car: "By car", carText: "Information to be confirmed.", bus: "Shuttle bus", busText: "Information to be confirmed.", gmaps: "Open in Google Maps", waze: "Open in Waze" },
    schedule: { title: "Schedule", items: [], pending: "The schedule will be announced soon." },
    rsvp: { title: "RSVP", subject: "New RSVP", intro: "Please submit one response per family.", deadline: "Please respond by", contact: "Primary contact name", email: "Contact email", attending: "Will you be joining us?", yes: "Yes, we'll be there", no: "Sorry, we can't make it", guests: "Guests", guest: "Guest", name: "Full name", role: "Relationship", roleNone: "This is me", rolePartner: "Partner", roleChild: "Child", roleOther: "Other", roleDetails: "Please specify", kidsMenu: "Does this guest need a children's menu?", kidsMenuNo: "No", kidsMenuYes: "Yes", diet: "Does this guest have any allergies or dietary requirements?", noAllergies: "None", hasAllergies: "Yes", dietDetails: "Please specify", add: "Add guest", remove: "Remove", bus: "Shuttle bus", busOutTitle: "Outbound", busOut: "11:00", busOutNone: "I don't need the outbound bus", busReturnTitle: "Return", busReturnNone: "I don't need the return bus", busReturn22: "22:00", busReturn00: "00:00", msg: "Message (optional)", songs: "Which songs would you like to hear? (optional)", song: "Song", songPlaceholder: "Title or artist", addSong: "Add song", send: "Send RSVP", sending: "Sending…", ok: "Thank you! We've received your response.", err: "Could not send. Please try again.", required: "Please enter your name and email address." },
    stay: { title: "Where to stay", dist: "from the venue", visit: "Visit website", pending: "Accommodation recommendations will be added soon." },
    faq: { title: "FAQ", items: [
      { q: "What should I wear?", a: "Smart cocktail attire. Comfortable shoes are recommended for the garden." },
      { q: "Are children welcome?", a: "Of course! Let us know on the RSVP form so we can arrange a children's menu." },
      { q: "How do I RSVP?", a: "Please submit one response per family using the form on this website." },
      { q: "Is parking available?", a: "Yes, complimentary parking is available at the venue." } ] },
    gallery: { title: "Our story", pending: "Photos will be added soon." },
    gifts: { title: "Gifts", text: "Your presence is the greatest gift. More information will be added soon.", copy: "Copy IBAN", copied: "Copied!", list: "View gift list", pending: "Information to be confirmed." },
    footer: "With love, ",
    music: { play: "Play music", pause: "Pause music", unavailable: "Music unavailable", error: "Music could not be loaded. Check that the file is in the public folder." },
  },
};
