export const site = {
  name: "Lic. Lorena Lujan Valentin",
  short: "Lorena Lujan",
  role: "Licenciada en Enfermería",
  cep: "00000", // <- Número de colegiatura CEP
  phone: "51954799196", // <- WhatsApp con código de país, sin + ni espacios
  phoneDisplay: "+51 954 799 196",
  url: "https://www.tudominio.pe",
  zones: ["El Agustino", "Santa Anita", "La Molina", "San Juan de Lurigancho", "Lima Centro"],
};

export const waLink = (msg = "Hola Lic. Lorena, quisiera información sobre sus servicios de enfermería a domicilio.") =>
  `https://wa.me/${site.phone}?text=${encodeURIComponent(msg)}`;

export const services = [
  {
    title: "Medicamentos e inyectables",
    rx: true,
    text: "Administración segura en tu casa, siguiendo la indicación de tu médico.",
    items: ["Inyectables intramusculares y subcutáneos", "Endovenosos directos y venoclisis", "Cóctel de vitaminas endovenosas"],
  },
  {
    title: "Curación de heridas",
    rx: false,
    text: "Cuidado limpio y supervisado para que cada herida cicatrice bien.",
    items: ["Heridas quirúrgicas y retiro de puntos o grapas", "Úlceras por presión (escaras) y pie diabético", "Quemaduras leves"],
  },
  {
    title: "Dispositivos y terapia respiratoria",
    rx: true,
    text: "Manejo y cambio de dispositivos, con la técnica y bioseguridad que corresponden.",
    items: ["Sondas vesicales y nasogástricas", "Ostomías y traqueostomías", "Nebulizaciones, aspiración de secreciones y oxigenoterapia"],
  },
  {
    title: "Cuidado integral por turnos",
    rx: false,
    text: "Acompañamiento profesional de 8, 12 o 24 horas.",
    items: ["Postoperatorio: signos vitales, drenajes y movilización", "Adultos mayores, Alzheimer, secuelas de ACV y cuidados paliativos", "Puérperas y recién nacido: cordón umbilical y lactancia"],
  },
  {
    title: "Control preventivo",
    rx: false,
    text: "Consultas y monitoreo para detectar a tiempo y cuidarte mejor.",
    items: ["Presión arterial, glucosa capilar y saturación de oxígeno", "Control de peso y talla", "Educación en estilos de vida saludables"],
  },
  {
    title: "Capacitación y salud ocupacional",
    rx: false,
    text: "Para familias, cuidadores y empresas.",
    items: ["Movilización de pacientes y prevención de escaras", "Administración segura de medicamentos orales", "Campañas de prevención, primeros auxilios y bioseguridad"],
  },
];

export const faqs = [
  ["¿Necesito receta médica?", "Para inyectables, vitaminas endovenosas, venoclisis y manejo de dispositivos sí: trabajamos solo con indicación médica vigente. Para controles preventivos, educación y cuidados generales no es necesaria."],
  ["¿Qué distritos atienden?", "El Agustino, Santa Anita, La Molina, San Juan de Lurigancho y Lima Centro. Si estás cerca de estas zonas, consúltanos por WhatsApp."],
  ["¿Qué debo tener listo para la visita?", "La receta o indicación médica, los medicamentos indicados y un espacio limpio y bien iluminado. Te confirmamos los detalles al coordinar."],
  ["¿Cuánto cuesta?", "Depende del servicio, la zona y el horario. Escríbenos por WhatsApp y recibes una cotización clara antes de agendar."],
  ["¿Atienden emergencias?", "No. Ante una emergencia llama al 106 (SAMU) o acude al establecimiento de salud más cercano."],
];

export const icons: Record<string, string> = {
  wa: "M20.5 3.5A11.9 11.9 0 0 0 12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6A12 12 0 0 0 12 24c6.6 0 12-5.4 12-12 0-3.2-1.2-6.2-3.5-8.5zM12 22a10 10 0 0 1-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A10 10 0 1 1 12 22zm5.5-7.5c-.3-.1-1.8-.9-2-1s-.5-.1-.7.1-.8 1-1 1.2-.4.2-.7.1a8.2 8.2 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.700 3.700 0 0 0-1.100 2.700c0 1.600 1.200 3.200 1.300 3.400s2.300 3.500 5.600 4.900c2 .9 2.800.9 3.800.8.600-.1 1.800-.7 2-1.500s.3-1.400.2-1.500-.3-.2-.6-.3z",
  chat: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  close: "M18 6 6 18M6 6l12 12",
};
