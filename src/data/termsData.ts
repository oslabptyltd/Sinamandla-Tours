export interface TermSection {
  id: string;
  number: number;
  title: string;
  paragraphs: string[];
}

export const COMPANY_INFO = {
  brandName: "Sinamandla Express Tours",
  locationBadge: "SINAMANDLA EXPRESS TOURS · KWAGGAFONTEIN, MPUMALANGA",
  intro:
    "Please read these terms and conditions carefully prior to making a reservation or traveling with Sinamandla Express Tours.",
  heroImage:
    "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1920&q=80",
  heroAlt: "Elephants gathered beside a waterhole in a Southern African reserve",
  footerSummary:
    "310 Kwaggafontein, Mpumalanga, 0458 South Africa · Bookings & WhatsApp: +27 76 899 3002 · Marketing & WhatsApp: +27 78 756 2081 · Email: info@sinamandla.co.za",
  copyrightLine:
    "© 2026 Sinamandla Express Tours · Bookings: +27 76 899 3002 · Marketing: +27 78 756 2081 · HR: +27 76 606 5719 / +27 73 953 4437 · Tel: +27 13 976 4255 - Website created by OS LAB (Pty) Ltd",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Journeys", href: "#journeys" },
  { label: "Reservations", href: "#reservations" },
  { label: "FAQ", href: "#faq" },
  { label: "Booking Terms", href: "#terms", active: true },
];

export const TERMS_SECTIONS: TermSection[] = [
  {
    id: "scheduling",
    number: 1,
    title: "Scheduling time, routes, and luggage",
    paragraphs: [
      "We cannot be held liable for any delays due to our transport or flight not running to schedule. Excursions cannot be guaranteed and will only be undertaken if time and circumstances permit. Departure and arrival times are approximate and cannot be guaranteed, and we reserve the right to alter routing any time between departure and arrival points.",
      "It is the company's decision to use any type of transport according to our budget or any changes on trips. Sinamandla Express Tours does not pay for a customer's luggage on flights; it is the customer's responsibility to pay for their luggage on flights. We also do not pay for any lost or damaged luggage; customers are responsible for looking after their belongings while traveling with us and are advised to lock their rooms before going on a tour and keep keys in a safe place.",
    ],
  },
  {
    id: "booking-payments",
    number: 2,
    title: "Booking and payments",
    paragraphs: [
      "All prices and services are correct at the time of updating, and all prices, services, and departures are subject to change without prior notice. The company reserves the right to alter the published price of any tour due to increasing tariffs, levies, and entry fees or exchange rate fluctuations, determined at the company's sole discretion.",
      "A non-refundable 30% deposit is required within 20 days of your reservation to ensure your booking (forming part of the total payment and offset against the total charge). We do not hold unpaid bookings for more than 20 days. The remaining 70% balance is due in full at least 20 days prior to your departure if unpaid by 20 days before departure; the company reserves the right to treat the booking as cancelled with forfeiture of the deposit, or postpone the trip to a date suiting our budget. Late payments are not acceptable. 100% full payment is required for tours booked 20 days or less before departure.",
      "For international travelers paying by credit card, under South African Reserve Bank foreign currency regulations all payments must be converted into South African Rand prior to credit card processing, which may cause foreign exchange variances as the Rand strengthens or weakens. For bank transfers, the client must instruct their bank that the net invoice amount equals the funds entering into Sinamandla Express Tours' bank account and that all bank charges are for the client's account; we cannot accommodate or attend bookings without received payment. Group discounts apply when booking more than 10 people traveling together (family, friends, or other groups).",
    ],
  },
  {
    id: "travel-documents",
    number: 3,
    title: "All travel documents",
    paragraphs: [
      "It is the client's sole responsibility to ensure that passports, health certificates, proof of vaccinations, and any other required documentation are in order for the countries visited. We support contacting the relevant embassies or travel agents.",
    ],
  },
  {
    id: "illness-disability",
    number: 4,
    title: "Illness and disability",
    paragraphs: [
      "If you suffer from any illness or disability, undergo medical treatment, or have any condition that may affect you or others during your trip in any way, you must declare this openly, honestly, and comprehensively to Sinamandla Express Tours at the time of booking. Arranging medication or treatment while away is your responsibility. Failing to declare conditions, illnesses, or disabilities constitutes a breach of these terms and can result in exclusion from your booked trip or excursion without refund of any payment.",
    ],
  },
  {
    id: "photography",
    number: 5,
    title: "Photography",
    paragraphs: [
      "Sinamandla Express Tours reserves the right without notice to use any photography or film taken by staff on the tour for general publicity purposes without payment or permission.",
    ],
  },
  {
    id: "contact-details",
    number: 6,
    title: "Contact and office details",
    paragraphs: [
      "Sinamandla Express Tours · Head Office: 310 Kwaggafontein, Mpumalanga Province, 0458, South Africa (Business profile address: 310 Kwaggafontein, Mpumalanga, 0458). Bookings & WhatsApp: +27 76 899 3002 · Marketing & WhatsApp: +27 78 756 2081 · HR: +27 76 606 5719 / +27 73 953 4437 · Tel: +27 13 976 4255 · Website: www.sinamandla.co.za",
    ],
  },
];