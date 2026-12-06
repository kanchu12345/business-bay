/* ==========================================================================
   BUSINESS BAY SRI LANKA — Interactive Website Scripts
   ========================================================================== */

const SERVICE_DATA = {
  'split-inverter-ac': {
    title: 'Split & Inverter AC Service',
    subtitle: '14-point split and inverter AC servicing to restore crisp cooling, stop indoor drain leaks, and lower monthly CEB or LECO electricity bills.',
    badge: '14-Point Check',
    pricing: 'LKR 3,500 – LKR 7,500 per unit',
    response: '60 – 90 mins per unit (Same-day Colombo dispatch)',
    warranty: '90-day workmanship warranty',
    description:
      'Designed for Sri Lanka’s humid tropical climate and coastal salt air, our 14-point service keeps inverter PCBs, blower wheels, and outdoor condensers running at peak efficiency across Colombo 01–15, Dehiwala, Mount Lavinia, Kandy, and Galle.',
    highlights: [
      'Filter, evaporator coil, and blower wheel deep cleaning',
      'High-pressure drain line flushing to prevent wall dampness',
      'Outdoor condenser fin wash and anti-corrosion check',
      'Ampere draw, airflow temperature, and refrigerant pressure verification',
      'Before-and-after WhatsApp photo report — call 074 113 4881'
    ],
    idealFor: 'Apartments, family homes, and offices in Colombo 01–15, Dehiwala, Mount Lavinia, Kandy, and Galle.',
    ctaText: 'Book AC Service on WhatsApp'
  },
  'handyman-carpentry': {
    title: 'Handyman & Carpentry',
    subtitle: 'Precision door and cupboard hinge alignment, timber repairs, TV wall mounting, curtain tracks, and full move-in property snagging.',
    badge: 'Multi-Skilled',
    pricing: 'LKR 3,000 – LKR 12,000 per job',
    response: 'Same-day or next-day scheduled slot',
    warranty: '90-day workmanship warranty',
    description:
      'Monsoon humidity frequently causes teak and mahogany doors to swell and kitchen cabinetry hinges to sag. Our carpenters and multi-trade handymen handle precision fixes cleanly.',
    highlights: [
      'Door planing, mortise lock replacement, and soft-close hinge tuning',
      'Heavy TV bracket, mirror, shelving, and artwork mounting',
      'Curtain rod, blind, and mosquito mesh frame installation',
      'Anti-fungal bathroom & pantry silicone re-sealing',
      'Full apartment or villa handover snagging lists — call 074 113 4881'
    ],
    idealFor: 'Homeowners, landlords, and commercial offices needing reliable multi-task finishing.',
    ctaText: 'Request Handyman Quote'
  },
  'plumbing-pump-repair': {
    title: 'Plumbing & Pump Repair',
    subtitle: 'Pressure pump servicing, concealed leak detection, monsoon drain jetting, mixer tap replacement, and toilet cistern repairs.',
    badge: 'Zero Mess',
    pricing: 'LKR 3,500 – LKR 15,000 (excl. major pumps)',
    response: '60 – 90 min emergency response in Colombo',
    warranty: '90-day service warranty · 6-month OEM parts warranty',
    description:
      'From noisy booster pumps and low top-floor water pressure to blocked monsoon gullies and dripping concealed valves, we resolve plumbing faults without unnecessary wall breaking.',
    highlights: [
      'Domestic pressure pump, float switch, and foot valve repair',
      'Moisture-meter and pressure-test leak tracing',
      'Concealed cistern, flush valve, and angle valve replacement',
      'Kitchen, bathroom, and balcony drain descaling & jetting',
      'NWSDB supply line non-return valve installation — call 074 113 4881'
    ],
    idealFor: 'Multi-storey homes, Colombo apartments, and boutique guesthouses.',
    ctaText: 'Book Plumber Now'
  },
  'roof-wall-waterproofing': {
    title: 'Roof & Wall Waterproofing',
    subtitle: 'SLS-certified elastomeric roof slab, balcony, bathroom, and exterior wall waterproofing built to stop Sri Lankan monsoon seepage.',
    badge: 'Monsoon Shield',
    pricing: 'LKR 450 – LKR 1,250 per sq. ft.',
    response: 'Free moisture inspection · 2 – 5 day application',
    warranty: 'Up to 5-year waterproofing warranty',
    description:
      'Heavy monsoon downpours and intense UV exposure quickly crack standard cement screeds. We trace moisture paths first and apply multi-coat tropical elastomeric or crystalline systems.',
    highlights: [
      'Digital moisture-meter mapping of roof slabs and damp walls',
      'Crack routing, pressure-washing, and primer bonding',
      'Multi-coat UV-resistant elastomeric or torch-on membrane application',
      'Bathroom tile-joint epoxy grouting without hacking',
      '48-hour ponding test verification before handover — call 074 113 4881'
    ],
    idealFor: 'Flat concrete roofs, balconies, parapet walls, and wet areas across Sri Lanka.',
    ctaText: 'Schedule Moisture Inspection'
  },
  'electrical-solar-backup': {
    title: 'Electrical & Solar Backup',
    subtitle: 'CEB & IET-compliant fault finding, tripping RCCB/MCB fixes, DB board upgrades, lightning surge protection, and backup wiring.',
    badge: 'CEB & IET Compliant',
    pricing: 'LKR 3,500 – LKR 18,000 per job',
    response: 'Same-day fault resolution',
    warranty: '90-day workmanship · 6-month genuine breaker warranty',
    description:
      'Grid voltage fluctuations and tropical thunderstorms demand safe earthing and properly rated distribution boards. Our licensed electricians keep your family and equipment protected.',
    highlights: [
      'Tripping RCCB/ELCB earth-leakage tracing and breaker replacement',
      'Single-phase and three-phase DB board neat rewiring & labeling',
      'Type-2 lightning & surge protection device (SPD) installation',
      'Changeover switch setup for inverters and backup generators',
      'Ceiling fan, chandelier, water heater isolator, and LED upgrades — call 074 113 4881'
    ],
    idealFor: 'Homes, retail shops, and offices experiencing tripping breakers or voltage spikes.',
    ctaText: 'Book Licensed Electrician'
  },
  'interior-exterior-painting': {
    title: 'Interior & Exterior Painting',
    subtitle: 'Dust-free interior repaints, damp-wall treatment, and anti-fungal tropical WeatherShield exterior coatings for Sri Lankan homes.',
    badge: 'Turnkey Finish',
    pricing: 'LKR 110 – LKR 260 per sq. ft. (labor + material)',
    response: '1 – 5 days depending on area',
    warranty: '1-year workmanship warranty against peeling',
    description:
      'High humidity and coastal salt air cause algae streaks and blistering paint. We prepare surfaces thoroughly with alkali-resistant primers and breathable tropical exterior emulsions.',
    highlights: [
      'Full floor, furniture, and fixture masking before sanding',
      'Fungicidal wash, skim-coat putty, and damp-seal primer',
      'Two-coat washable interior emulsion or WeatherShield exterior finish',
      'Timber varnish, grille enamel, and gate touch-ups',
      'Thorough post-paint cleanup and walkthrough — call 074 113 4881'
    ],
    idealFor: 'Move-in apartment refreshes, Kandy hillside villas, and coastal homes in Galle & Mount Lavinia.',
    ctaText: 'Get Painting Estimate'
  },
  'masonry-tile-repairs': {
    title: 'Masonry & Tile Repairs',
    subtitle: 'Hollow or cracked floor tile replacement, boundary wall plastering, interlocking paving fixes, and waterproof epoxy grouting.',
    badge: 'Structural Care',
    pricing: 'LKR 5,500 – LKR 25,000 per job',
    response: '1 – 3 days scheduled',
    warranty: '90-day structural & adhesion warranty',
    description:
      'From popped porcelain tiles caused by thermal expansion to spalling boundary wall plaster, our masons match finishes seamlessly and use polymer-modified adhesives.',
    highlights: [
      'Lifting and resetting hollow, tented, or cracked floor/wall tiles',
      'Stain-proof epoxy regrouting for bathrooms and kitchens',
      'External plaster patching, lintel repair, and spalling concrete care',
      'Driveway interlocking block re-leveling and drain kerb repairs',
      'Debris bagging and clean site removal — call 074 113 4881'
    ],
    idealFor: 'Residential villas, apartment bathrooms, and commercial lobbies.',
    ctaText: 'Book Masonry Team'
  },
  'hot-water-geyser': {
    title: 'Hot Water & Geyser Repair',
    subtitle: 'Electric storage geyser, instant shower heater, and solar hot water descaling, thermostat replacement, and pressure-valve servicing.',
    badge: 'Same-Day Fix',
    pricing: 'LKR 3,500 – LKR 11,500 (excl. heating element)',
    response: 'Same-day repair across Colombo & Kandy',
    warranty: '90-day service · 6-month OEM element warranty',
    description:
      'Mineral scale buildup and tripping thermal cutouts are the top causes of lukewarm water or tripping breakers. We service all major storage, instant, and solar water heaters safely.',
    highlights: [
      'Heating element and thermostat testing and OEM replacement',
      'Sacrificial magnesium anode check and tank descaling',
      'Safety relief (PRV) and non-return valve inspection',
      '20A DP isolator switch and heat-resistant wiring check',
      'Solar thermal collector air-lock bleeding and sensor check — call 074 113 4881'
    ],
    idealFor: 'Homes, apartments, and hillside residences in Kandy and Colombo.',
    ctaText: 'Fix My Water Heater'
  },
  'overhead-tank-cleaning': {
    title: 'Overhead Water Tank Cleaning',
    subtitle: 'SLS food-safe draining, high-pressure scrubbing, and antibacterial disinfection for overhead polyethylene and concrete sump tanks.',
    badge: 'Food-Safe Certified',
    pricing: 'LKR 4,500 – LKR 9,500 per tank',
    response: '90 – 120 mins per tank',
    warranty: 'Certified hygiene & clarity check',
    description:
      'Sediment, iron sludge, and monsoon runoff accumulate quickly in overhead tanks and underground sumps. Our 5-stage food-safe sanitization restores clean, odor-free household water.',
    highlights: [
      'Controlled dewatering and sludge vacuum extraction',
      'High-pressure rotary wall and floor scrubbing',
      'SLS food-grade antibacterial mist disinfection',
      'Clean water rinse, float-valve check, and lid sealing',
      'Before-and-after tank interior photos on WhatsApp — call 074 113 4881'
    ],
    idealFor: 'Family houses, apartment complexes, schools, and restaurants.',
    ctaText: 'Book Tank Sanitization'
  },
  'pest-control-termite': {
    title: 'Pest Control & Termite Care',
    subtitle: 'Odorless gel & barrier treatments for cockroaches, ants, mosquitoes, rodents, and subterranean termite protection for timber roofs.',
    badge: 'Family-Safe Formulas',
    pricing: 'LKR 6,500 – LKR 28,000 depending on sq. ft.',
    response: '60 – 120 mins (low-odor family-safe formulas)',
    warranty: '6-month general pest · up to 3-year termite warranty',
    description:
      'Sri Lanka’s warm, damp climate accelerates subterranean termite activity and kitchen pest breeding. We use targeted, child- and pet-friendly treatments with zero messy residue.',
    highlights: [
      'Gel baiting for kitchen cabinets, hinges, and appliances',
      'Perimeter residual spray and monsoon mosquito breeding-spot control',
      'Subterranean termite drilling & soil-barrier injection',
      'Tamper-proof rodent bait stations for gardens and stores',
      'Follow-up inspection schedule — call 074 113 4881'
    ],
    idealFor: 'Homes, villas, food businesses, and timber-roofed properties.',
    ctaText: 'Book Pest Inspection'
  },
  'solar-inverter-backup': {
    title: 'Solar & Inverter Backup',
    subtitle: 'Hybrid solar inverter diagnostics, lithium/tubular battery health checks, panel washing, and seamless power-cut backup tuning.',
    badge: 'Yield Optimization',
    pricing: 'LKR 4,500 – LKR 16,500 per visit',
    response: 'Same-day diagnostic visit',
    warranty: '90-day service warranty',
    description:
      'Dust, bird droppings, and coastal salt film can cut rooftop solar yield by up to 25%. We clean panels safely with soft deionized brushes and optimize hybrid inverter backup settings.',
    highlights: [
      'Soft-brush solar panel wash for maximum CEB/LECO net-metering output',
      'DC isolator, MC4 connector, and surge arrester thermal check',
      'Hybrid inverter firmware, MPPT string, and changeover testing',
      'Battery bank voltage balancing and terminal anti-corrosion care',
      'Generation yield report before and after cleaning — call 074 113 4881'
    ],
    idealFor: 'Grid-tied and hybrid solar homes and offices across Sri Lanka.',
    ctaText: 'Book Solar Service'
  },
  'cctv-smart-cabling': {
    title: 'CCTV & Smart Cabling',
    subtitle: 'HD/IP CCTV camera installation, NVR troubleshooting, weatherproof Cat6 cabling, Wi-Fi mesh setup, and smart doorbell wiring.',
    badge: 'Security & Wi-Fi',
    pricing: 'LKR 4,000 – LKR 15,000 per point / service',
    response: 'Same-day or next-day installation',
    warranty: '90-day cabling & termination warranty',
    description:
      'Keep your Colombo residence, Kandy villa, or office connected and secure with weather-sealed outdoor conduits, surge-protected NVR racks, and reliable mobile viewing.',
    highlights: [
      'IP & analog CCTV camera mounting, aiming, and night-vision check',
      'NVR hard-drive health check and mobile app remote viewing setup',
      'Concealed Cat6 LAN cabling, wall jacks, and patch-panel neatening',
      'Whole-home Wi-Fi mesh placement for thick concrete walls',
      'Outdoor junction box waterproofing against monsoon rain — call 074 113 4881'
    ],
    idealFor: 'Homes, gated residences, retail stores, and multi-floor offices.',
    ctaText: 'Book CCTV & Cabling'
  },
  'annual-contracts': {
    title: 'Annual Maintenance Contract (AMC)',
    subtitle: 'Year-round peace of mind for Sri Lankan homes, apartments, and commercial suites.',
    badge: 'Most Popular',
    pricing: 'From LKR 36,000 / year',
    response: '24/7 Priority Colombo Dispatch',
    warranty: '90-day workmanship · 6-month OEM parts warranty',
    description:
      'Protect your Sri Lankan home, apartment, or commercial office from unexpected monsoon leaks, electrical trips, and AC breakdowns with scheduled quarterly AC & MEP inspections, overhead tank cleaning, and zero labor callout fees.',
    highlights: [
      'Scheduled quarterly AC servicing & MEP preventive inspections',
      'Annual overhead water tank sanitization included',
      '24/7 priority emergency callouts with zero labor callout fees',
      'Dedicated Business Bay coordinator & WhatsApp photo reports — call 074 113 4881'
    ],
    idealFor: 'Homeowners, overseas landlords, apartments, and commercial offices.',
    ctaText: 'Request Custom AMC Plan'
  },
  'ac-jet-wash': {
    title: 'AC Jet Wash & Deep Clean',
    subtitle: 'Waterproof-bag high-pressure jet wash to blast out black mold, coastal salt, and musty odors.',
    badge: 'Deep Hygiene',
    pricing: 'From LKR 4,500 per unit',
    response: 'Same-day service available',
    warranty: '90-day workmanship warranty',
    description:
      'Using a sealed waterproof catch-bag so your walls and furniture stay spotless, we jet-wash the evaporator fins, blower drum, and drain pan to restore full airflow.',
    highlights: [
      'Sealed waterproof catch-bag high-pressure indoor & outdoor wash',
      'Non-corrosive coil treatment for coastal salt-air buildup & mold',
      'Blower wheel, fin straightening & condensate drain line unblocking',
      'Before-and-after WhatsApp photo proof — call 074 113 4881'
    ],
    idealFor: 'Homes and offices with weak AC airflow or musty odors.',
    ctaText: 'Book Jet Wash'
  }
};

// Alias legacy keys to the 12 canonical Sri Lanka service keys
const LEGACY_SERVICE_ALIASES = {
  'ac-servicing': 'split-inverter-ac',
  'coil-cleaning': 'ac-jet-wash',
  'waterproofing': 'roof-wall-waterproofing',
  'electrical': 'electrical-solar-backup',
  'plumbing': 'plumbing-pump-repair',
  'painting': 'interior-exterior-painting',
  'handyman': 'handyman-carpentry',
  'water-tank': 'overhead-tank-cleaning',
  'overhead-water-tank-cleaning': 'overhead-tank-cleaning',
  'hot-water-geyser-repair': 'hot-water-geyser',
  'pest-control-termite-care': 'pest-control-termite',
  'duct-cleaning': 'roof-wall-waterproofing',
  'amc': 'annual-contracts'
};

const BLOG_ARTICLES = {
  'ac-frequency': {
    tag: 'HVAC Guide · Sri Lanka Climate',
    title: 'How Often Should You Service Your Air Conditioning in Colombo & Sri Lanka?',
    readTime: '4 min read',
    body: `
      <p>In Sri Lanka's year-round tropical heat, coastal salt air, and heavy monsoon humidity, residential and commercial AC systems work significantly harder than units in temperate climates.</p>
      <h4>Recommended 3–4 Month Service Cycle</h4>
      <p>For apartments across Colombo 01–15, homes in Nawala, Rajagiriya, and Nugegoda, as well as properties in Kandy and Galle, Business Bay engineers recommend a full preventive check every 3 to 4 months—especially ahead of the inter-monsoon heat and after heavy rains.</p>
      <h4>What Happens If You Skip Servicing?</h4>
      <ul>
        <li><strong>Higher CEB & LECO Bills:</strong> Dust and biofilm-coated coils force fans and compressors to consume 15–25% more electricity.</li>
        <li><strong>Drain Line Overflows:</strong> Tropical fungal buildup blocks condensate trays, causing ceiling leaks and dampness damage.</li>
        <li><strong>Indoor Air Quality Drop:</strong> Humidity-trapped allergens and mold spores circulate directly through bedrooms and offices.</li>
      </ul>
      <p>Our 14-point AC service keeps every vent cold, dry, and whisper-quiet all year round.</p>
    `
  },
  'ac-cost': {
    tag: 'Transparent Pricing · LKR Guide',
    title: 'How Much Does AC Servicing & Jet Wash Cost in Colombo?',
    readTime: '4 min read',
    body: `
      <p>Knowing standard local LKR rates before booking helps you avoid surprise add-on charges on site. Here is how Business Bay prices residential and office AC care in Colombo:</p>
      <h4>Standard LKR Service Tiers</h4>
      <ul>
        <li><strong>14-Point Routine Service (From LKR 3,500 / unit):</strong> Filter wash, indoor/outdoor coil brush-down, drain line flush, amp draw check, and thermostat calibration.</li>
        <li><strong>Waterproof Bag Jet Wash (From LKR 4,500 / unit):</strong> Full high-pressure chemical-safe wash inside a waterproof collection jacket—ideal for musty odors, damp mold, or weak airflow.</li>
        <li><strong>Refrigerant Top-Up &amp; Leak Check:</strong> Quoted upfront in LKR only after pressure-testing with calibrated R32 / R410A gauges.</li>
      </ul>
      <p>Every visit includes a written LKR estimate before we start—and you pay only after testing the cooling.</p>
    `
  },
  'travel-checklist': {
    tag: 'Homeowners · Monsoon & Travel Tips',
    title: 'Smart Pre-Travel & Monsoon Checklist Before Leaving Your Sri Lankan Property',
    readTime: '3 min read',
    body: `
      <p>Leaving your Colombo apartment or family home vacant during monsoon season or overseas travel? Ten minutes of preparation prevents costly leaks, tropical humidity mold, and unpleasant odors when you return.</p>
      <ul>
        <li><strong>Set AC Thermostats to 25°C (Dry / Auto):</strong> Never leave sealed rooms unventilated in tropical humidity—excess moisture warps timber doors and encourages mildew.</li>
        <li><strong>Flush & Shut Angle Valves:</strong> Close washing machine and dishwasher supply valves to eliminate burst-hose risk during pressure surges.</li>
        <li><strong>Clear Balcony & Roof Drains:</strong> Falling leaves and debris can clog terrace scuppers before heavy monsoon downpours.</li>
        <li><strong>Book a Pre-Travel Inspection:</strong> Annual Contract members can request a quick pre-departure check before flying out.</li>
      </ul>
    `
  },
  'amc-guide': {
    tag: 'Commercial & Residential · AMC',
    title: 'Residential vs. Commercial Annual Maintenance Contracts: Which Fits Best?',
    readTime: '4 min read',
    body: `
      <p>Whether you manage an executive suite in Colombo 03 or own a family home in Nawala or Dehiwala, planned maintenance consistently costs less than reactive emergency callouts.</p>
      <h4>Residential AMC</h4>
      <p>Designed for homeowners, tenants, and landlords—covering quarterly AC servicing, plumbing & electrical callouts, and priority 60-minute emergency attendance.</p>
      <h4>Commercial AMC</h4>
      <p>Tailored for Colombo offices, clinics, hospitality venues, and retail spaces—featuring after-hours servicing windows, SLA-backed uptime guarantees, and consolidated monthly compliance reports.</p>
    `
  }
};

const REVIEWS_DATA = [
  {
    name: 'Ruwan Perera',
    area: 'Colombo 07 (Cinnamon Gardens)',
    category: 'ac',
    categoryLabel: 'Inverter AC Jet Wash & AMC',
    date: 'Verified Client',
    rating: 5,
    text: 'Best maintenance team we have dealt with in Colombo. They jet-washed four inverter ACs using catch-bags without a single drop on our teak floors, and our CEB bill dropped noticeably the very next month.'
  },
  {
    name: 'Dilani Jayawardena',
    area: 'Nawala, Rajagiriya',
    category: 'plumbing',
    categoryLabel: 'Roof & Balcony Waterproofing',
    date: 'Verified Client',
    rating: 5,
    text: 'Two contractors failed to stop our upper balcony leaking during the May monsoon. Business Bay traced the dampness with a moisture meter, applied an elastomeric membrane, and tested it for 48 hours. Completely dry since.'
  },
  {
    name: 'Kasun Wickramasinghe',
    area: 'Nugegoda',
    category: 'electrical',
    categoryLabel: 'DB Board & Solar Backup',
    date: 'Verified Client',
    rating: 5,
    text: 'Our main RCCB kept tripping every time it rained. Their electrician found the earth-leakage fault in twenty minutes, replaced the faulty breaker neatly, and gave a clear LKR invoice.'
  },
  {
    name: 'Shalini Fernando',
    area: 'Mount Lavinia',
    category: 'ac',
    categoryLabel: 'AC Service & Exterior Painting',
    date: 'Verified Client',
    rating: 5,
    text: 'Living near the beach, salt air ruins outdoor AC units and exterior paint fast. Business Bay coated our condenser fins, repainted with anti-fungal WeatherShield, and finished right on schedule.'
  },
  {
    name: 'Tharindu Bandara',
    area: 'Kandy',
    category: 'plumbing',
    categoryLabel: 'Hot Water Geyser & Plumbing',
    date: 'Verified Client',
    rating: 5,
    text: 'Booked via WhatsApp for our family home in Kandy. They descaled our solar hot water tank, replaced a leaking pressure pump valve, and sent before-and-after photos while I was at work in Colombo.'
  },
  {
    name: 'Fathima Rizvi',
    area: 'Galle Fort',
    category: 'amc',
    categoryLabel: 'Annual Maintenance Contract',
    date: 'Verified Client',
    rating: 5,
    text: 'Managing a boutique villa remotely used to be stressful. Business Bay’s AMC team handles our quarterly AC servicing, termite checks, and plumbing touch-ups reliably every single time.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initSearch();
  initScrollAnimations();
  initStatCounters();
  initFlipCards();
  initServiceCatalogFilter();
  initReviews();
  initFaq();
  initModals();
  initForms();
  initContactPageForm();
});

/* Sticky Header Shadow */
function initStickyHeader() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* Mobile Navigation Drawer + Services Accordion */
function initMobileMenu() {
  const toggle = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileDrawer');
  const closeBtn = document.getElementById('mobileDrawerClose');
  const accBtn = document.getElementById('mobileServicesAccordionBtn');
  const accList = document.getElementById('mobileServicesSublist');

  if (toggle && drawer) {
    const closeDrawer = (restoreFocus = false) => {
      drawer.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (restoreFocus) toggle.focus();
    };

    toggle.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopImmediatePropagation();
        closeDrawer(true);
      });
    }

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer(true);
      }
    });
  }

  if (accBtn && accList) {
    accBtn.addEventListener('click', (e) => {
      e.stopImmediatePropagation();
      const isOpen = accList.classList.toggle('open');
      accBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }
}

/* Live Search Popover */
function initSearch() {
  const input = document.getElementById('navSearchInput');
  const popover = document.getElementById('searchPopover');
  if (!input || !popover) return;

  const searchItems = [
    ...Object.entries(SERVICE_DATA).map(([key, s]) => ({
      title: s.title,
      desc: s.subtitle,
      action: () => openServiceModal(key)
    })),
    { title: 'Customer Testimonials', desc: 'Verified client reviews across Colombo, Kandy & Galle', href: '#testimonials' },
    { title: 'FAQ & Pricing Policy', desc: 'Answers on callouts, LKR rates & warranties', href: '#faq' },
    { title: 'Get a Free Quote', desc: 'Request an instant WhatsApp or callback estimate', action: () => openQuoteModal('') }
  ];

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      popover.classList.remove('open');
      popover.innerHTML = '';
      return;
    }

    const matches = searchItems
      .filter((item) => item.title.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q))
      .slice(0, 5);

    if (!matches.length) {
      popover.innerHTML = '<div class="search-result-item">No matching services found.<small>Try "AC", "Plumbing", "Waterproofing", or "Solar"</small></div>';
    } else {
      popover.innerHTML = '';
      matches.forEach((m) => {
        const el = document.createElement('a');
        el.href = m.href || '#services';
        el.className = 'search-result-item';
        el.innerHTML = `<strong>${m.title}</strong><small>${m.desc}</small>`;
        el.addEventListener('click', (e) => {
          popover.classList.remove('open');
          if (m.action) {
            e.preventDefault();
            m.action();
          }
        });
        popover.appendChild(el);
      });
    }
    popover.classList.add('open');
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-search')) {
      popover.classList.remove('open');
    }
  });
}

/* Scroll-Reveal Animations */
let scrollRevealObserver = null;

function observeScrollAnimations(root = document) {
  const els = root.querySelectorAll('[data-animate]:not(.is-visible)');
  if (!els.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const reveal = (el) => el.classList.add('is-visible');

  if (prefersReduced || !('IntersectionObserver' in window)) {
    els.forEach(reveal);
    return;
  }

  const viewportH = window.innerHeight || document.documentElement.clientHeight;
  els.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < viewportH * 0.96 && rect.bottom > 0) {
      reveal(el);
    } else if (scrollRevealObserver) {
      scrollRevealObserver.observe(el);
    }
  });
}

function initScrollAnimations() {
  const animatedEls = document.querySelectorAll('[data-animate]');
  if (!animatedEls.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const reveal = (el) => el.classList.add('is-visible');

  if (prefersReduced || !('IntersectionObserver' in window)) {
    animatedEls.forEach(reveal);
    return;
  }

  scrollRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          reveal(entry.target);
          scrollRevealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  observeScrollAnimations(document);

  // Scroll listener fallback so no element ever stays stuck invisible
  let scrollTicking = false;
  const checkRemainingOnScroll = () => {
    scrollTicking = false;
    const remaining = document.querySelectorAll('[data-animate]:not(.is-visible)');
    if (!remaining.length) {
      window.removeEventListener('scroll', onScrollFallback);
      return;
    }
    const vh = window.innerHeight || document.documentElement.clientHeight;
    remaining.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.98 && rect.bottom > 0) {
        reveal(el);
        if (scrollRevealObserver) scrollRevealObserver.unobserve(el);
      }
    });
  };

  const onScrollFallback = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(checkRemainingOnScroll);
    }
  };

  window.addEventListener('scroll', onScrollFallback, { passive: true });
}

/* Count-Up Stats Animation */
function initStatCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setFinalValue = (el) => {
    const target = parseFloat(el.dataset.count);
    if (Number.isNaN(target)) return;
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const formatted =
      decimals > 0
        ? target.toFixed(decimals)
        : Math.round(target).toLocaleString('en-US');
    el.textContent = `${prefix}${formatted}${suffix}`;
  };

  const animate = (el) => {
    if (el.dataset.counted === 'true') return;
    const target = parseFloat(el.dataset.count);
    if (Number.isNaN(target)) return;
    el.dataset.counted = 'true';

    if (prefersReduced) {
      setFinalValue(el);
      return;
    }

    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      const formatted =
        decimals > 0
          ? current.toFixed(decimals)
          : Math.round(current).toLocaleString('en-US');
      el.textContent = `${prefix}${formatted}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setFinalValue(el);
      }
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    const viewportH = window.innerHeight || document.documentElement.clientHeight;
    counters.forEach((c) => {
      const rect = c.getBoundingClientRect();
      if (rect.top < viewportH && rect.bottom > 0) {
        animate(c);
      } else {
        observer.observe(c);
      }
    });
  } else {
    counters.forEach(animate);
  }
}

/* Touch- & Keyboard-Friendly Flip Cards (8 Specialized AC Cards) */
function initFlipCards() {
  const cards = document.querySelectorAll('.flip-card');
  if (!cards.length) return;

  cards.forEach((card) => {
    const setFlipped = (force) => {
      const next = typeof force === 'boolean' ? force : !card.classList.contains('is-flipped');
      card.classList.toggle('is-flipped', next);
      card.setAttribute('aria-expanded', String(next));
    };

    card.addEventListener('click', (e) => {
      if (e.target.closest('.flip-back__close')) {
        e.stopPropagation();
        e.stopImmediatePropagation();
        setFlipped(false);
        return;
      }

      // Allow back-face links and [data-open-quote] CTAs to execute without toggling flip
      if (e.target.closest('a, button:not(.flip-back__close)')) {
        return;
      }

      e.stopImmediatePropagation();
      setFlipped();
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        if (e.target === card) {
          e.preventDefault();
          e.stopImmediatePropagation();
          setFlipped();
        }
      } else if (e.key === 'Escape' && card.classList.contains('is-flipped')) {
        e.stopImmediatePropagation();
        setFlipped(false);
        card.focus();
      }
    });
  });
}

/* Reviews Filter & Rendering */
function initReviews() {
  const grid = document.getElementById('reviewsGrid');
  const pills = document.querySelectorAll('.filter-pill');
  if (!grid) return;

  const render = (filter) => {
    const list =
      filter === 'all' ? REVIEWS_DATA : REVIEWS_DATA.filter((r) => r.category === filter);
    grid.innerHTML = list
      .map(
        (r, idx) => `
      <article class="review-card" data-animate="fade-up" style="--anim-delay: ${Math.min(idx * 60, 300)}ms;">
        <div>
          <div class="review-card-head">
            <span class="review-stars" aria-label="${r.rating} out of 5 stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</span>
            <span class="review-badge">${r.categoryLabel}</span>
          </div>
          <p class="review-text">“${r.text}”</p>
        </div>
        <div class="review-meta">
          <div>
            <strong>${r.name}</strong><br />
            <span>${r.area}</span>
          </div>
          <span>${r.date}</span>
        </div>
      </article>`
      )
      .join('');
    observeScrollAnimations(grid);
  };

  render('all');

  pills.forEach((pill) => {
    pill.addEventListener('click', () => {
      pills.forEach((p) => {
        p.classList.remove('active');
        p.setAttribute('aria-pressed', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-pressed', 'true');
      render(pill.dataset.filter || 'all');
    });
  });
}

/* FAQ Accordion */
function initFaq() {
  const questions = document.querySelectorAll('.faq-question');
  if (!questions.length) return;

  questions.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });
}

/* Modals Management */
function initModals() {
  document.querySelectorAll('[data-open-quote]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openQuoteModal(btn.dataset.openQuote || '');
    });
  });

  document.querySelectorAll('[data-service-key]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openServiceModal(btn.dataset.serviceKey);
    });
  });

  document.querySelectorAll('[data-blog-key]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openBlogModal(btn.dataset.blogKey);
    });
  });

  const videoBtn = document.getElementById('openVideoModal');
  if (videoBtn) {
    videoBtn.addEventListener('click', () => openModal('videoModal'));
  }

  const feedbackBtn = document.getElementById('openFeedbackBtn');
  if (feedbackBtn) {
    feedbackBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('feedbackModal');
    });
  }

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
    }
  });
}

function openModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add('open');
}

function closeModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove('open');
}

function openQuoteModal(prefillService) {
  const select = document.getElementById('quoteService');
  if (select && prefillService) {
    const quoteAliases = {
      'ac jet wash & deep clean': 'Split & Inverter AC Service',
      'ac-jet-wash': 'Split & Inverter AC Service',
      'annual-contracts': 'Annual Maintenance Contract (AMC)',
      amc: 'Annual Maintenance Contract (AMC)'
    };
    const normalized = prefillService.trim().toLowerCase();
    const candidate = quoteAliases[normalized] || prefillService;
    const matched = Array.from(select.options).find(
      (opt) =>
        opt.value === candidate ||
        opt.value.toLowerCase() === normalized ||
        opt.text.trim().toLowerCase() === normalized
    );
    if (matched) {
      select.value = matched.value;
    } else if (SERVICE_DATA[LEGACY_SERVICE_ALIASES[normalized] || normalized]) {
      const svcTitle = SERVICE_DATA[LEGACY_SERVICE_ALIASES[normalized] || normalized].title;
      const titleMatch = Array.from(select.options).find((opt) => opt.value === svcTitle);
      if (titleMatch) select.value = titleMatch.value;
    }
  }
  closeModal('serviceModal');
  openModal('quoteModal');
}

function openServiceModal(key) {
  const resolvedKey = LEGACY_SERVICE_ALIASES[key] || key;
  const data = SERVICE_DATA[resolvedKey];
  if (!data) return;

  const titleEl = document.getElementById('serviceModalTitle');
  const bodyEl = document.getElementById('serviceModalBody');
  if (!titleEl || !bodyEl) return;

  titleEl.textContent = data.title;
  bodyEl.innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
      <span class="review-badge">${data.badge}</span>
      ${data.pricing ? `<span class="review-badge" style="background:#EEF6FF;color:#004A99;font-weight:700;">${data.pricing}</span>` : ''}
      <span class="review-badge" style="background:#F4F7FA;color:#06142B;">${data.response}</span>
      <span class="review-badge" style="background:#F4F7FA;color:#004A99;">${data.warranty}</span>
    </div>
    <p style="margin-top:0;color:#1E293B;">${data.description}</p>
    <h4 style="margin:16px 0 10px;color:#06142B;font-size:0.95rem;text-transform:uppercase;letter-spacing:0.04em;">What Is Included</h4>
    <ul style="padding-left:18px;margin:0 0 18px;color:#526071;font-size:0.92rem;">
      ${data.highlights.map((h) => `<li style="margin-bottom:7px;">${h}</li>`).join('')}
    </ul>
    ${data.idealFor ? `<p style="margin:0 0 20px;font-size:0.88rem;color:#526071;"><strong>Ideal for:</strong> ${data.idealFor}</p>` : ''}
    <div style="display:flex;gap:12px;flex-wrap:wrap;">
      <button type="button" class="btn btn-primary" data-modal-quote-btn="true">${data.ctaText || 'Book / Get Free Quote'}</button>
      <a href="tel:+94741134881" class="btn btn-outline-navy">Call 074 113 4881</a>
      <a href="https://wa.me/94741134881?text=${encodeURIComponent(`Hello Business Bay Sri Lanka, I would like to inquire about ${data.title}.`)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-navy">WhatsApp Us</a>
    </div>
  `;

  const quoteBtn = bodyEl.querySelector('[data-modal-quote-btn]');
  if (quoteBtn) {
    quoteBtn.addEventListener('click', () => openQuoteModal(data.title));
  }

  openModal('serviceModal');
}

function openBlogModal(key) {
  const article = BLOG_ARTICLES[key];
  if (!article) return;

  const titleEl = document.getElementById('blogModalTitle');
  const bodyEl = document.getElementById('blogModalBody');
  if (!titleEl || !bodyEl) return;

  titleEl.textContent = article.title;
  bodyEl.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;font-size:0.82rem;color:#526071;">
      <span class="review-badge">${article.tag}</span>
      <span>${article.readTime}</span>
    </div>
    <div style="color:#1E293B;font-size:0.95rem;line-height:1.7;">${article.body}</div>
    <div style="margin-top:22px;padding-top:16px;border-top:1px solid #E2E7EC;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <strong style="color:#06142B;font-size:0.9rem;">Need an engineer in Colombo, Kandy, or Galle?</strong>
      <button type="button" class="btn btn-primary" onclick="closeModal('blogModal');openQuoteModal('Split & Inverter AC Service')">Request Free Quote</button>
    </div>
  `;
  openModal('blogModal');
}

/* Form Handlers + WhatsApp Deep-Link + Toast Feedback */
function initForms() {
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('quoteName')?.value || '').trim();
      const phone = (document.getElementById('quotePhone')?.value || '').trim();
      const email = (document.getElementById('quoteEmail')?.value || '').trim();
      const area = (document.getElementById('quoteArea')?.value || '').trim();
      const service = (document.getElementById('quoteService')?.value || '').trim();
      const notes = (document.getElementById('quoteNotes')?.value || '').trim();

      const message = [
        'Hello Business Bay Sri Lanka, I would like a free quote:',
        `• Service: ${service || 'N/A'}`,
        `• Name: ${name || 'N/A'}`,
        `• Phone: ${phone || 'N/A'}`,
        `• Area/City: ${area || 'N/A'}`,
        `• Email: ${email || 'N/A'}`,
        `• Details: ${notes || 'N/A'}`
      ].join('\n');

      const waUrl = 'https://wa.me/94741134881?text=' + encodeURIComponent(message);
      window.__lastQuoteWaUrl = waUrl;

      const win = window.open(waUrl, '_blank', 'noopener');
      if (!win) {
        window.location.href = waUrl;
      }

      closeModal('quoteModal');
      quoteForm.reset();
      showToast(`Opening WhatsApp (074 113 4881) with your ${service || 'quote'} request, ${name || 'there'}...`);
    });
  }

  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      newsletterForm.reset();
      showToast('Subscribed! Monthly Sri Lankan property care tips from Business Bay are on their way.');
    });
  }

  const feedbackForm = document.getElementById('feedbackForm');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal('feedbackModal');
      feedbackForm.reset();
      showToast('Thank you for sharing your feedback with Business Bay Sri Lanka!');
    });
  }
}

/* Services Page Category Filter */
function initServiceCatalogFilter() {
  const filterBtns = document.querySelectorAll('.service-filter-pill');
  const cards = document.querySelectorAll('.service-detail-card[data-category]');
  const countLabel = document.getElementById('servicesFilterCount');
  if (!filterBtns.length || !cards.length) return;

  const applyFilter = (category) => {
    let visibleCount = 0;
    cards.forEach((card) => {
      const match = category === 'all' || card.dataset.category === category;
      card.hidden = !match;
      if (match) visibleCount += 1;
    });
    if (countLabel) {
      countLabel.textContent = `Showing ${visibleCount} of ${cards.length} services`;
    }
    observeScrollAnimations();
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      applyFilter(btn.dataset.serviceFilter || 'all');
    });
  });
}

/* Helper: Pre-select <select> option from URL param via exact value, alias map, or label */
function selectOptionByParam(selectEl, rawParam, aliasMap = {}) {
  if (!selectEl || !rawParam) return false;
  const trimmed = rawParam.trim();
  if (!trimmed) return false;

  const lower = trimmed.toLowerCase();
  const slugified = lower
    .replace(/&/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const mappedValue = aliasMap[lower] || aliasMap[slugified] || trimmed;
  const mappedLower = mappedValue.toLowerCase();

  const options = Array.from(selectEl.options).filter((opt) => opt.value !== '');
  const match =
    options.find((opt) => opt.value.toLowerCase() === mappedLower) ||
    options.find((opt) => opt.value.toLowerCase() === lower) ||
    options.find((opt) => opt.text.trim().toLowerCase() === lower) ||
    options.find((opt) => opt.text.trim().toLowerCase().includes(lower));

  if (match) {
    selectEl.value = match.value;
    return true;
  }
  return false;
}

/* Contact Page Direct WhatsApp Form + URL Prefill */
function initContactPageForm() {
  const form = document.getElementById('contactWhatsAppForm');
  if (!form) return;

  const serviceSelect = document.getElementById('contactService');
  const areaSelect = document.getElementById('contactArea');
  const statusEl = document.getElementById('contactFormStatus');

  const params = new URLSearchParams(window.location.search);
  const serviceParam = params.get('service') || params.get('plan') || '';
  const areaParam = params.get('area') || '';

  const contactServiceAliases = {
    ac: 'split-inverter-ac',
    'ac-servicing': 'split-inverter-ac',
    'ac-jet-wash': 'split-inverter-ac',
    'coil-cleaning': 'split-inverter-ac',
    'ac-installation': 'split-inverter-ac',
    'ac-repair': 'split-inverter-ac',
    handyman: 'handyman-carpentry',
    carpentry: 'handyman-carpentry',
    plumbing: 'plumbing-pump-repair',
    waterproofing: 'roof-wall-waterproofing',
    'duct-cleaning': 'roof-wall-waterproofing',
    electrical: 'electrical-solar-backup',
    painting: 'interior-exterior-painting',
    masonry: 'masonry-tile-repairs',
    'tile-repairs': 'masonry-tile-repairs',
    'hot-water-geyser': 'hot-water-geyser-repair',
    geyser: 'hot-water-geyser-repair',
    'overhead-tank-cleaning': 'overhead-water-tank-cleaning',
    'water-tank': 'overhead-water-tank-cleaning',
    'pest-control-termite': 'pest-control-termite-care',
    'pest-control': 'pest-control-termite-care',
    termite: 'pest-control-termite-care',
    solar: 'solar-inverter-backup',
    cctv: 'cctv-smart-cabling',
    amc: 'amc-villa',
    'amc-custom': 'amc-villa',
    'annual-contracts': 'amc-villa',
    'annual-maintenance-contract': 'amc-villa',
    'annual-maintenance-contract-amc': 'amc-villa',
    apartment: 'amc-apartment',
    'apartment-amc': 'amc-apartment',
    villa: 'amc-villa',
    'villa-amc': 'amc-villa',
    'home-villa-amc': 'amc-villa',
    commercial: 'amc-commercial',
    'commercial-amc': 'amc-commercial'
  };

  const contactAreaAliases = {
    colombo: 'colombo-01-15',
    'colombo-01-15': 'colombo-01-15',
    nawala: 'nawala-rajagiriya',
    rajagiriya: 'nawala-rajagiriya',
    battaramulla: 'nawala-rajagiriya',
    nugegoda: 'nugegoda-maharagama',
    kohuwala: 'nugegoda-maharagama',
    maharagama: 'nugegoda-maharagama',
    dehiwala: 'dehiwala-mt-lavinia',
    'mount-lavinia': 'dehiwala-mt-lavinia',
    'mt-lavinia': 'dehiwala-mt-lavinia',
    ratmalana: 'dehiwala-mt-lavinia',
    'western-province': 'western-province-other',
    negombo: 'western-province-other',
    gampaha: 'western-province-other',
    panadura: 'western-province-other',
    kandy: 'kandy',
    galle: 'galle'
  };

  if (serviceParam) {
    selectOptionByParam(serviceSelect, serviceParam, contactServiceAliases);
  }

  if (areaParam) {
    selectOptionByParam(areaSelect, areaParam, contactAreaAliases);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const honeypot = document.getElementById('contactWebsite');
    if (honeypot && honeypot.value.trim() !== '') return;

    const nameEl = document.getElementById('contactName');
    const companyEl = document.getElementById('contactCompany');
    const phoneEl = document.getElementById('contactPhone');
    const emailEl = document.getElementById('contactEmail');
    const messageEl = document.getElementById('contactMessage');

    const name = (nameEl?.value || '').trim();
    const company = (companyEl?.value || '').trim();
    const phone = (phoneEl?.value || '').trim();
    const email = (emailEl?.value || '').trim();
    const serviceLabel =
      serviceSelect && serviceSelect.selectedIndex >= 0
        ? serviceSelect.options[serviceSelect.selectedIndex].text
        : '';
    const areaLabel =
      areaSelect && areaSelect.selectedIndex >= 0
        ? areaSelect.options[areaSelect.selectedIndex].text
        : '';
    const messageText = (messageEl?.value || '').trim();

    if (!name || !phone || !serviceSelect?.value || !areaSelect?.value || !messageText) {
      if (statusEl) {
        statusEl.textContent = 'Please complete all required fields before sending via WhatsApp.';
        statusEl.className = 'contact-form-status contact-form-status--error';
      }
      showToast('Please complete all required fields.');
      const firstMissing = [
        [!name, nameEl],
        [!phone, phoneEl],
        [!serviceSelect?.value, serviceSelect],
        [!areaSelect?.value, areaSelect],
        [!messageText, messageEl]
      ].find(([missing]) => missing)?.[1];
      if (firstMissing && typeof firstMissing.focus === 'function') {
        firstMissing.focus();
      }
      return;
    }

    const waLines = [
      'Hello Business Bay Sri Lanka, I would like to book / request a quote:',
      `• Name: ${name}`,
      company ? `• Company / Property: ${company}` : null,
      `• Phone: ${phone}`,
      email ? `• Email: ${email}` : null,
      `• Service / Plan: ${serviceLabel}`,
      `• Area / City: ${areaLabel}`,
      `• Details: ${messageText}`
    ].filter(Boolean);

    const waUrl = 'https://wa.me/94741134881?text=' + encodeURIComponent(waLines.join('\n'));
    window.__lastContactWaUrl = waUrl;

    const win = window.open(waUrl, '_blank', 'noopener');
    if (!win) {
      window.location.href = waUrl;
    }

    form.reset();
    if (statusEl) {
      statusEl.textContent =
        'Opening WhatsApp (+94 74 113 4881) with your inquiry details. Expect a written LKR response within 15 minutes.';
      statusEl.className = 'contact-form-status contact-form-status--success';
    }
    showToast(`Opening WhatsApp with your ${serviceLabel} request, ${name}...`);
  });
}

function showToast(message) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__bbToastTimer);
  window.__bbToastTimer = setTimeout(() => toast.classList.remove('show'), 4600);
}
