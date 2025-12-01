export const pricingPlans = [
  {
    title: "Explorador",
    price: "$250 MXN", // Precio de un Day Pass típico
    isPopular: false,
    features: [
      { text: "Acceso por un día completo", included: true },
      { text: "Renta de equipo (Arnés y Gatos)", included: true },
      { text: "Acceso a zona de pesas y cardio", included: true },
      { text: "Clases de técnica y yoga", included: false },
      { text: "Locker privado fijo", included: false },
      { text: "Pases de invitado ilimitados", included: false },
    ],
  },
  {
    title: "Ascenso",
    price: "$1,290/mes", // Membresía estándar
    isPopular: true, // El plan que quieres vender
    features: [
      { text: "Acceso ilimitado 24/7", included: true },
      { text: "Renta de equipo (Arnés y Gatos)", included: false }, // Generalmente los socios tienen su propio equipo
      { text: "Acceso a zona de pesas y cardio", included: true },
      { text: "Clases de técnica y yoga", included: true },
      { text: "Locker privado fijo", included: false },
      { text: "Pases de invitado ilimitados", included: false },
    ],
  },
  {
    title: "Cumbre Pro",
    price: "$1,890/mes", // Membresía VIP
    isPopular: false,
    features: [
      { text: "Acceso ilimitado 24/7", included: true },
      { text: "Descuento en tienda y cafetería", included: true },
      { text: "Acceso a zona de pesas y cardio", included: true },
      { text: "Clases de técnica y yoga", included: true },
      { text: "Locker privado fijo", included: true },
      { text: "Pases de invitado ilimitados", included: true },
    ],
  },
];
