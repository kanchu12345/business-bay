/* ==========================================================================
   BUSINESS BAY — Interactive Website Scripts
   ========================================================================== */

const SERVICE_DATA = {
  'annual-contracts': {
    title: 'Annual Maintenance Plans',
    subtitle: 'Year-round peace of mind for Sri Lankan homes, apartments, and commercial suites.',
    badge: 'Most Popular',
    pricing: 'Plans from LKR 4,500 / month',
    response: 'Priority 60-Min Emergency Dispatch',
    warranty: '12-Month Service & 6-Month Parts Warranty',
    description:
      'Protect your Colombo 01–15 residence, Nawala or Rajagiriya home, Mount Lavinia villa, or commercial office with scheduled preventive visits and 24/7 emergency callouts across Western Province, Kandy, and Galle. Transparent LKR annual plans with zero surprise repair bills — call 074 113 4881 for a free property assessment.',
    highlights: [
      '3 to 4 scheduled AC, electrical, plumbing & waterproofing inspections per year',
      '24/7 priority emergency callout coverage with zero inspection fees',
      'Dedicated Business Bay coordinator, digital job cards & CEB/IET safety checks',
      'Tailored packages for Apartments, Bungalows, Villas & Commercial Offices'
    ]
  },
  'ac-servicing': {
    title: 'Split & Inverter AC Service',
    subtitle: '14-point HVAC inspection engineered for Sri Lanka’s tropical heat and monsoon humidity.',
    badge: '14-Point Check',
    pricing: 'From LKR 3,500 per unit',
    response: 'Same-Day Technician Dispatch',
    warranty: '12-Month Workmanship Warranty',
    description:
      'Keep your cooling crisp and CEB/LECO electricity bills low through Sri Lanka’s year-round heat and coastal humidity. Our qualified HVAC technicians service all major Inverter & Split brands (Daikin, LG, Abans, Singer, Gree, Mitsubishi) across Colombo, Nugegoda, Dehiwala, Kandy, and Galle.',
    highlights: [
      'Full 14-point cooling efficiency, airflow & inverter PCB diagnostic',
      'Filter wash, condensate drain flush & anti-fungal tropical treatment',
      'R32 / R410A refrigerant pressure check & leak inspection',
      'Free on-site inspection for multi-unit homes — call 074 113 4881 to book'
    ]
  },
  'coil-cleaning': {
    title: 'AC Jet Wash & Deep Clean',
    subtitle: 'High-pressure bag-wash & evaporator coil restoration for peak cooling and clean air.',
    badge: 'Deep Hygiene',
    pricing: 'From LKR 5,500 per unit',
    response: 'Same-Day Service Available',
    warranty: '6-Month Cooling Efficiency Guarantee',
    description:
      'Clogged evaporator coils and blower wheels force your AC to draw excess CEB/LECO power while circulating monsoon mold and musty odors. Our mess-free waterproof collection-bag Jet Wash removes biofilm and coastal salt-air residue safely.',
    highlights: [
      'Mess-free waterproof jacket high-pressure indoor & outdoor unit wash',
      'Non-corrosive coil treatment to strip coastal salt-air buildup & mold',
      'Blower wheel, fin straightening & condensate drain line unblocking',
      'Immediate drop in vent temperature — call 074 113 4881 for multi-AC discounts'
    ]
  },
  'waterproofing': {
    title: 'Roof & Wall Waterproofing',
    subtitle: 'Monsoon-proof terrace, bathroom, and exterior wall dampness protection.',
    badge: 'Monsoon Shield',
    pricing: 'Free Moisture Survey · From LKR 1,200 / sq.ft',
    response: 'Site Inspection Within 24 Hours',
    warranty: 'Up to 5-Year Waterproofing Warranty',
    description:
      'Stop monsoon roof leaks, ceiling seepage, and rising wall dampness before structural damage sets in. Using SLS-certified elastomeric membranes, crystalline slurries, and PU injection grouting, we protect flat roofs, balconies, and wet areas across Colombo, Kandy, and Galle.',
    highlights: [
      'Thermal & moisture-meter dampness tracing with zero guesswork',
      'Flat roof, slab & balcony UV-resistant elastomeric membrane coating',
      'Bathroom & tiled wet-area epoxy grouting without breaking tiles',
      'Rising damp treatment & salt-efflorescence wall barrier — call 074 113 4881'
    ]
  },
  'electrical': {
    title: 'Electrical & Solar Backup',
    subtitle: 'CEB & IET-compliant electricians for DB boards, solar inverters, and generator changeover.',
    badge: '24/7 Emergency',
    pricing: 'Inspection from LKR 2,500',
    response: 'Under 60-Min Emergency Response',
    warranty: '12-Month Service Warranty',
    description:
      'From tripping RCD breakers and DB board upgrades to solar/hybrid inverter backup wiring, automatic generator changeover switches, and lightning-surge protection, our licensed electricians keep your Sri Lankan home or office safe and powered.',
    highlights: [
      'CEB & IET-compliant DB board upgrades, earthing & RCD/MCB replacements',
      'Hybrid solar inverter, battery backup & generator changeover wiring',
      'Lightning-surge arrestors, short-circuit tracing & thermal fault checks',
      '24/7 emergency fault callouts across Colombo & suburbs on 074 113 4881'
    ]
  },
  'plumbing': {
    title: 'Plumbing & Pump Repair',
    subtitle: 'Pressure pump servicing, geyser repairs, concealed leak tracing, and drain jetting.',
    badge: 'Zero Mess',
    pricing: 'Inspection from LKR 2,500',
    response: '60-Min Urgent Callout',
    warranty: '12-Month Workmanship Warranty',
    description:
      'Keep water pressure steady and stop hidden leaks before they damage walls or inflate your NWSDB water bill. Our master plumbers service domestic pressure pumps, float switches, hot water geysers, and monsoon-blocked drains.',
    highlights: [
      'Pressure pump, booster & automatic float-switch repair & replacement',
      'Acoustic & thermal concealed pipe leak detection with minimal tile disturbance',
      'Hot water geyser thermostat, heating element & pressure valve servicing',
      'High-pressure drain jetting & sanitaryware installation — call 074 113 4881'
    ]
  },
  'painting': {
    title: 'Interior & Exterior Painting',
    subtitle: 'Monsoon-proof Nippon & Dulux WeatherShield finishes for homes, villas, and offices.',
    badge: 'Turnkey Finish',
    pricing: 'Free On-Site Quote · From LKR 95 / sq.ft',
    response: 'Free Color & Scope Survey in 24 Hours',
    warranty: '12-Month Finish Warranty',
    description:
      'Whether refreshing a Colombo 03 apartment between tenants or protecting a coastal facade in Dehiwala, Mount Lavinia, or Galle, we treat monsoon dampness, apply anti-fungal primers, and deliver crisp, clean WeatherShield finishes on schedule.',
    highlights: [
      'Full floor, furniture & skirting masking with spotless post-job clean-up',
      'Crack filling, damp-seal priming & anti-fungal tropical wall preparation',
      'Genuine SLS-certified Nippon, Dulux & Robbialac WeatherShield coatings',
      'Free measurement & fixed LKR quotation — call 074 113 4881'
    ]
  },
  'handyman': {
    title: 'Carpentry & Handyman',
    subtitle: 'Door locks, teak furniture repairs, precision mounting, and property snagging fixes.',
    badge: 'Multi-Skilled',
    pricing: 'From LKR 2,500 per visit',
    response: 'Flexible Same-Day & Weekend Slots',
    warranty: '12-Month Service Warranty',
    description:
      'Knock out your entire home or office repair list in a single visit. Our uniformed Business Bay technicians handle swollen monsoon timber doors, Yale/smart lock installations, cabinetry hinges, TV mounting, and bathroom silicone resealing.',
    highlights: [
      'Door lock, smart lock, closer & monsoon-swollen timber door alignment',
      'Kitchen pantry hinge, drawer runner & custom carpentry repairs',
      'Laser-levelled TV, mirror, curtain track & heavy shelving mounting',
      'Anti-fungal bathroom silicone resealing & handover snagging — call 074 113 4881'
    ]
  },
  'water-tank': {
    title: 'Overhead Water Tank Cleaning',
    subtitle: 'SLS food-safe overhead & underground sump tank scrubbing, flushing, and disinfection.',
    badge: 'Food-Safe Certified',
    pricing: 'From LKR 4,500 per tank',
    response: 'Scheduled Within 24–48 Hours',
    warranty: 'Completion Certificate & Photo Proof',
    description:
      'Clean tap water starts at the tank. We drain, sludge-vacuum, high-pressure scrub, and disinfect overhead black/poly tanks and underground sumps with SLS food-grade solutions for homes, apartments, and offices across Sri Lanka.',
    highlights: [
      'Complete draining, sediment sludge removal & high-pressure rotary wash',
      'Food-safe, non-toxic disinfection & UV/chlorine-safe rinsing',
      'Ball-cock float valve check, overflow mesh & tank lid sealing',
      'Before/after photo report & TDS clarity check — book on 074 113 4881'
    ]
  }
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
  'duct-cost': {
    tag: 'Indoor Air Quality · Pricing Guide',
    title: 'What Affects AC Duct Cleaning Costs in Sri Lankan Homes & Offices?',
    readTime: '5 min read',
    body: `
      <p>Transparent pricing starts with understanding what actually determines the time, equipment, and crew size needed for proper HVAC duct cleaning in Sri Lanka.</p>
      <h4>4 Key Cost Factors</h4>
      <ul>
        <li><strong>Number of FCU / Thermostat Zones:</strong> A 1-bedroom Colombo apartment typically has 2–3 zones, while a multi-storey home or office can have 7 or more independent air handlers.</li>
        <li><strong>Duct Material & Accessibility:</strong> Rigid sheet-metal ducts vs. flexible ducting require tailored rotary brush heads and access hatches.</li>
        <li><strong>Coil & Blower Contamination:</strong> Adding a deep coil wash alongside duct sanitation prevents fresh dust and mold from blowing back into clean ducts.</li>
        <li><strong>Sanitization Grade:</strong> Food-safe botanical or hospital-grade anti-microbial fogging ensures monsoon mold spores are eliminated.</li>
      </ul>
      <p>Every Business Bay duct quote includes a fixed written LKR scope and before-and-after borescope photos—no hidden add-ons on site.</p>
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
    name: 'Kasun Perera',
    area: 'Colombo 07 (Cinnamon Gardens)',
    category: 'ac',
    categoryLabel: 'AC & Duct',
    date: 'Nov 2026',
    rating: 5,
    text: 'Booked Business Bay for a full 14-point AC service and duct cleaning in our Colombo 07 apartment. The engineers arrived on the dot, protected every sofa, and showed us real before/after camera footage.'
  },
  {
    name: 'Dilani Jayawardena',
    area: 'Nawala, Rajagiriya',
    category: 'amc',
    categoryLabel: 'Annual Contract',
    date: 'Nov 2026',
    rating: 5,
    text: 'Switched our home to Business Bay’s Annual Contract earlier this year. Having one reliable team handle our AC, booster pumps, and electrical checks with zero surprise fees is worth every rupee.'
  },
  {
    name: 'Nalin Wijesekera',
    area: 'Colombo 03 (Kollupitiya)',
    category: 'electrical',
    categoryLabel: 'Electrical',
    date: 'Oct 2026',
    rating: 5,
    text: 'Our office DB board tripped at 8 AM before a client presentation. A Business Bay electrician arrived within 40 minutes, traced the faulty breaker cleanly, and had us back online.'
  },
  {
    name: 'Roshani Fernando',
    area: 'Dehiwala – Mount Lavinia',
    category: 'plumbing',
    categoryLabel: 'Plumbing',
    date: 'Oct 2026',
    rating: 5,
    text: 'They found a hidden bathroom mixer leak using thermal imaging without breaking a single extra tile. Polite crew, immaculate clean-up, and clear pricing before starting.'
  },
  {
    name: 'Ashan Silva',
    area: 'Kandy',
    category: 'ac',
    categoryLabel: 'AC & Duct',
    date: 'Sep 2026',
    rating: 5,
    text: 'Consistent quality every single visit. Our cooling improved noticeably after their deep coil wash and our monthly CEB electricity bill dropped right away.'
  },
  {
    name: 'Tharini De Silva',
    area: 'Galle Fort & Coastal',
    category: 'amc',
    categoryLabel: 'Annual Contract',
    date: 'Sep 2026',
    rating: 5,
    text: 'From coastal salt-air AC care to handyman mounting, Business Bay lives up to Connected to Success. Easy WhatsApp scheduling on 0741134881 and real engineers, never subcontractors.'
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initSearch();
  initScrollAnimations();
  initStatCounters();
  initReviews();
  initFaq();
  initModals();
  initForms();
});

/* Mobile Navigation Drawer */
function initMobileMenu() {
  const toggle = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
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
    { title: 'How We Compare', desc: 'See why Business Bay outperforms standard contractors', href: '#compare' },
    { title: 'Customer Testimonials', desc: '4.9/5 rating across 2,400+ Sri Lankan reviews', href: '#testimonials' },
    { title: 'FAQ & Pricing Policy', desc: 'Answers on callouts, warranties & island-wide coverage', href: '#faq' },
    { title: 'Get a Free Quote', desc: 'Request an instant callback or estimation', action: () => openQuoteModal('') }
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
      popover.innerHTML = '<div class="search-result-item">No matching services found.<small>Try "AC", "Plumbing", "Contract", or "Painting"</small></div>';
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
    el.dataset.counted = 'true';

    if (prefersReduced) {
      setFinalValue(el);
      return;
    }

    const target = parseFloat(el.dataset.count);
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
            <span class="review-stars" aria-label="${r.rating} out of 5 stars">★★★★★</span>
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
      pills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      render(pill.dataset.filter);
    });
  });
}

/* FAQ Accordion */
function initFaq() {
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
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
    select.value = prefillService;
  }
  closeModal('serviceModal');
  openModal('quoteModal');
}

const LEGACY_SERVICE_ALIASES = {
  'duct-cleaning': 'waterproofing'
};

function openServiceModal(key) {
  const resolvedKey = LEGACY_SERVICE_ALIASES[key] || key;
  const data = SERVICE_DATA[resolvedKey];
  if (!data) return;

  document.getElementById('serviceModalTitle').textContent = data.title;
  document.getElementById('serviceModalBody').innerHTML = `
    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
      <span class="review-badge">${data.badge}</span>
      ${data.pricing ? `<span class="review-badge" style="background:#EEF6FF;color:#004A99;font-weight:700;">${data.pricing}</span>` : ''}
      <span class="review-badge" style="background:#F4F7FA;color:#06142B;">${data.response}</span>
      <span class="review-badge" style="background:#F4F7FA;color:#004A99;">${data.warranty}</span>
    </div>
    <p style="margin-top:0;color:#1E293B;">${data.description}</p>
    <h4 style="margin:16px 0 10px;color:#06142B;font-size:0.95rem;text-transform:uppercase;letter-spacing:0.04em;">What Is Included</h4>
    <ul style="padding-left:18px;margin:0 0 22px;color:#526071;font-size:0.92rem;">
      ${data.highlights.map((h) => `<li style="margin-bottom:7px;">${h}</li>`).join('')}
    </ul>
    <div style="display:flex;gap:12px;flex-wrap:wrap;">
      <button type="button" class="btn btn-primary" onclick="openQuoteModal('${data.title}')">Book / Get Free Quote</button>
      <a href="tel:+94741134881" class="btn btn-outline-navy">Call 074 113 4881</a>
      <a href="https://wa.me/94741134881" target="_blank" rel="noopener noreferrer" class="btn btn-outline-navy">WhatsApp Us</a>
    </div>
  `;
  openModal('serviceModal');
}

function openBlogModal(key) {
  const article = BLOG_ARTICLES[key];
  if (!article) return;

  document.getElementById('blogModalTitle').textContent = article.title;
  document.getElementById('blogModalBody').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;font-size:0.82rem;color:#526071;">
      <span class="review-badge">${article.tag}</span>
      <span>${article.readTime}</span>
    </div>
    <div style="color:#1E293B;font-size:0.95rem;line-height:1.7;">${article.body}</div>
    <div style="margin-top:22px;padding-top:16px;border-top:1px solid #E2E7EC;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
      <strong style="color:#06142B;font-size:0.9rem;">Need an engineer in Colombo, Kandy, or Galle?</strong>
      <button type="button" class="btn btn-primary" onclick="closeModal('blogModal');openQuoteModal('AC Servicing & Repair')">Request Free Quote</button>
    </div>
  `;
  openModal('blogModal');
}

/* Form Handlers + Toast Feedback */
function initForms() {
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('quoteName').value.trim();
      const phone = document.getElementById('quotePhone').value.trim();
      const email = document.getElementById('quoteEmail').value.trim();
      const area = document.getElementById('quoteArea').value.trim();
      const service = document.getElementById('quoteService').value.trim();
      const notes = document.getElementById('quoteNotes').value.trim();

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

function showToast(message) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__bbToastTimer);
  window.__bbToastTimer = setTimeout(() => toast.classList.remove('show'), 4600);
}
