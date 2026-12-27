// --- 1. TERMS & CONDITIONS DATA (Sinamandla Express Tours) ---
const TERMS_SECTIONS = [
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

// Render Terms & Conditions only if on T's&C's.html
const termsContainer = document.getElementById("terms-container");
if (termsContainer) {
  TERMS_SECTIONS.forEach((section) => {
    const article = document.createElement("article");
    article.className = "clause";
    article.id = section.id;

    const heading = document.createElement("h2");
    heading.textContent = `${section.number}. ${section.title}`;
    article.appendChild(heading);

    section.paragraphs.forEach((text) => {
      const p = document.createElement("p");
      p.textContent = text;
      article.appendChild(p);
    });

    termsContainer.appendChild(article);
  });
}

// --- 2. JOURNEYS / TOUR PACKAGES DATA ---
const IMG_ELEPHANTS =
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=800&q=80";
const IMG_SUNSET =
  "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80";
const IMG_SAVANNAH =
  "https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?auto=format&fit=crop&w=800&q=80";

const SA_ESCAPES = [
  {
    badge: "South Africa",
    title: "Cape Town & Winelands Tours",
    desc: "Scenic coastal drives, Table Mountain views, and curated wine estate tastings.",
    meta: "3–5 Days",
    image: IMG_ELEPHANTS,
  },
  {
    badge: "South Africa",
    title: "Durban City Tours",
    desc: "Golden beaches, warm Indian Ocean culture, and vibrant coastal cuisine.",
    meta: "2–4 Days",
    image: IMG_SUNSET,
  },
  {
    badge: "South Africa",
    title: "Kruger National Park & Panorama Route",
    desc: "Guided Big Five game drives paired with Blyde River Canyon viewpoints.",
    meta: "3–5 Days",
    image: IMG_SAVANNAH,
  },
  {
    badge: "South Africa",
    title: "Sun City Resort Tours",
    desc: "World-class entertainment, Valley of Waves, and luxury Pilanesberg escapes.",
    meta: "2–3 Days",
    image: IMG_SUNSET,
  },
  {
    badge: "South Africa",
    title: "Garden Route & Tsitsikamma",
    desc: "Forest canopies, coastal towns, and adventure activities along the southern coast.",
    meta: "4–6 Days",
    image: IMG_ELEPHANTS,
  },
  {
    badge: "South Africa",
    title: "Port Elizabeth / Gqeberha Tours",
    desc: "Coastal heritage, marine safaris, and Addo Elephant National Park.",
    meta: "3–4 Days",
    image: IMG_SAVANNAH,
  },
  {
    badge: "South Africa",
    title: "Kimberley Big Hole & Heritage",
    desc: "Historic diamond mining landmarks and Northern Cape hospitality.",
    meta: "2–3 Days",
    image: IMG_SUNSET,
  },
  {
    badge: "South Africa",
    title: "Limpopo Wildlife & Tours",
    desc: "Tranquil bushveld retreats and conservation encounters across Limpopo.",
    meta: "2–4 Days",
    image: IMG_SAVANNAH,
  },
  {
    badge: "South Africa",
    title: "East London & Wild Coast",
    desc: "Unspoiled coastlines, dramatic cliffs, and relaxing seaside stays.",
    meta: "3–5 Days",
    image: IMG_ELEPHANTS,
  },
];

const GLOBAL_DESTINATIONS = [
  {
    badge: "Regional",
    title: "Lesotho Mountain & Snow Tours",
    desc: "High-altitude passes, cultural villages, and scenic Maluti mountain views.",
    meta: "3–4 Days",
    image: IMG_SAVANNAH,
  },
  {
    badge: "Regional",
    title: "Mozambique Beach & Island Tours",
    desc: "Turquoise waters, Maputo nightlife, and fresh seafood along the coast.",
    meta: "4–6 Days",
    image: IMG_SUNSET,
  },
  {
    badge: "Regional",
    title: "Victoria Falls (Zimbabwe) Tours",
    desc: "The Smoke That Thunders, Zambezi river cruises, and thrilling excursions.",
    meta: "3–5 Days",
    image: IMG_ELEPHANTS,
  },
  {
    badge: "Regional",
    title: "Botswana (Gaborone / Chobe) Tours",
    desc: "Cultural city stops and iconic riverfront elephant safaris.",
    meta: "3–5 Days",
    image: IMG_SAVANNAH,
  },
  {
    badge: "Regional",
    title: "Namibia Desert & Coast Tours",
    desc: "Towering red dunes, Swakopmund charm, and unforgettable sunsets.",
    meta: "5–7 Days",
    image: IMG_ELEPHANTS,
  },
  {
    badge: "International",
    title: "Zanzibar Beach Holiday",
    desc: "White-sand beaches, Stone Town history, and spice island excursions.",
    meta: "5–7 Days",
    image: IMG_SUNSET,
  },
  {
    badge: "International",
    title: "Dubai, UAE Tours",
    desc: "Desert safaris, iconic skyscrapers, luxury shopping, and dhow cruises.",
    meta: "5–7 Days",
    image: IMG_ELEPHANTS,
  },
  {
    badge: "International",
    title: "Israel / Jerusalem Tours",
    desc: "Guided heritage journeys through historic and sacred landmarks.",
    meta: "7–10 Days",
    image: IMG_SUNSET,
  },
  {
    badge: "International",
    title: "Thailand Island Tours",
    desc: "Tropical islands, street markets, temples, and vibrant nightlife.",
    meta: "7–10 Days",
    image: IMG_SAVANNAH,
  },
];

function renderTourCards(containerId, tours) {
  const track = document.getElementById(containerId);
  if (!track) return;

  tours.forEach((tour) => {
    const card = document.createElement("article");
    card.className = "tour-card";

    card.innerHTML = `
      <img src="${tour.image}" alt="${tour.title}" class="tour-card-img" loading="lazy" />
      <div class="tour-card-body">
        <span class="tour-badge">${tour.badge}</span>
        <h3>${tour.title}</h3>
        <p>${tour.desc}</p>
        <div class="tour-card-footer">
          <span class="tour-meta">${tour.meta}</span>
          <a href="reservations.html" class="tour-link">Enquire <svg class="icon-arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
        </div>
      </div>
    `;

    track.appendChild(card);
  });
}

renderTourCards("sa-track", SA_ESCAPES);
renderTourCards("global-track", GLOBAL_DESTINATIONS);

// Carousel Arrow Buttons
document.querySelectorAll(".carousel-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const trackId = btn.dataset.target;
    const direction = Number(btn.dataset.dir);
    const track = document.getElementById(trackId);
    if (track) {
      track.scrollBy({ left: direction * 300, behavior: "smooth" });
    }
  });
});

const backBtn = document.getElementById("back-btn");

if (backBtn) {
  backBtn.addEventListener("click", () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.href = "index.html";
    }
  });
}