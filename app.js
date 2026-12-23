/* ==========================================================================
   GetLabour.com — Marketplace Application Logic
   Vanilla JS, localStorage persistence, zero external dependencies
   ========================================================================== */

(function () {
  'use strict';

  const STORAGE_KEY = 'getlabour_state_v1';

  // ---- Clean inline SVG Icon Library ----
  const ICONS = {
    zap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    droplet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>',
    wind: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>',
    hammer: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 12l-8.5 8.5c-.83.83-2.17.83-3 0 0 0 0 0 0 0a2.12 2.12 0 0 1 0-3L12 9"/><path d="M17.64 15L22 10.64"/><path d="M20.91 11.7l-1.25-1.25c-.6-.6-.93-1.4-.93-2.25v-.86L16.01 4.6a5.56 5.56 0 0 0-3.94-1.64H9l.92.82A6.18 6.18 0 0 1 12 8.4v1.56l2 2h2.47l2.26 1.91"/></svg>',
    roller: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="16" height="6" rx="2"/><path d="M18 6h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-8a2 2 0 0 0-2 2v2"/><rect x="8" y="17" width="4" height="5" rx="1"/></svg>',
    flame: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>',
    grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
    settings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.91 5.82L20 10.73l-5.09 3.7L16.82 21 12 17.27 7.18 21l1.91-6.57L4 10.73l6.09-1.91L12 3z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    star: '<svg viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    verified: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.39 2.09 3.16-.27.84 3.06 2.74 1.61-.93 3.03.93 3.03-2.74 1.61-.84 3.06-3.16-.27L12 22l-2.39-2.09-3.16.27-.84-3.06-2.74-1.61.93-3.03-.93-3.03 2.74-1.61.84-3.06 3.16.27L12 2zm-1.15 13.71l5.2-5.2-1.41-1.41-3.79 3.78-1.79-1.78-1.41 1.41 3.2 3.2z"/></svg>',
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    checkCircle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>'
  };

  // ---- Trade Catalog & Pricing Guide ----
  const TRADES = [
    { name: 'Electrician', icon: 'zap', count: 640, fromRate: 12000, baseMin: 15000, baseMax: 30000, dur: '1–3 hrs est.' },
    { name: 'Plumber', icon: 'droplet', count: 520, fromRate: 10000, baseMin: 12000, baseMax: 28000, dur: '1–3 hrs est.' },
    { name: 'Solar & Inverter', icon: 'sun', count: 290, fromRate: 25000, baseMin: 35000, baseMax: 75000, dur: '3–6 hrs est.' },
    { name: 'AC Technician', icon: 'wind', count: 410, fromRate: 12000, baseMin: 15000, baseMax: 32000, dur: '1–2 hrs est.' },
    { name: 'Carpenter', icon: 'hammer', count: 380, fromRate: 15000, baseMin: 20000, baseMax: 45000, dur: '3–6 hrs est.' },
    { name: 'Painter', icon: 'roller', count: 470, fromRate: 20000, baseMin: 30000, baseMax: 65000, dur: '1–2 days est.' },
    { name: 'Welder', icon: 'flame', count: 215, fromRate: 18000, baseMin: 25000, baseMax: 55000, dur: '3–5 hrs est.' },
    { name: 'Tiler', icon: 'grid', count: 330, fromRate: 22000, baseMin: 30000, baseMax: 68000, dur: '1–2 days est.' },
    { name: 'Generator Tech', icon: 'settings', count: 360, fromRate: 12000, baseMin: 15000, baseMax: 35000, dur: '2–4 hrs est.' },
    { name: 'Cleaner', icon: 'sparkles', count: 585, fromRate: 10000, baseMin: 14000, baseMax: 28000, dur: '3–5 hrs est.' }
  ];

  const CITY_MULT = {
    'Lagos': 1.15,
    'Abuja': 1.1,
    'Port Harcourt': 1.08,
    'Ibadan': 0.9,
    'Kano': 0.88,
    'Enugu': 0.92,
    'Benin City': 0.92
  };

  // ---- Seed Artisans (First 5 have dedicated generated editorial photos) ----
  const DEFAULT_PROS = [
    {
      id: 'pro-1',
      name: 'Tunde Balogun',
      trade: 'Electrician',
      city: 'Lagos',
      area: 'Lekki Phase 1',
      rating: 4.9,
      reviewsCount: 142,
      jobsDone: 284,
      rate: 15000,
      responseTime: '25 min',
      yearsExp: 9,
      availableToday: true,
      featured: true,
      photo: 'assets/pro_electrician.jpg',
      bio: 'NEMSA-certified residential and commercial electrician specializing in DB board upgrades, fault tracing, changeover switches, and earthing systems.',
      skills: ['DB Board Wiring', 'Fault Diagnostics', 'Changeover Switches', 'Earthing & Surge'],
      checks: ['NIN Verified', 'Phone Verified', 'Guarantor Checked', 'Trade Test Passed'],
      reviews: [
        { author: 'Adebayo O.', date: '2 weeks ago', rating: 5, text: 'Diagnosed a recurring breaker trip in 20 minutes and re-terminated the entire kitchen circuit neatly.' },
        { author: 'Ngozi K.', date: '1 month ago', rating: 5, text: 'Punctual, polite, wore proper gloves, and explained the bill item by item before starting.' }
      ]
    },
    {
      id: 'pro-2',
      name: 'Chukwudi Nwosu',
      trade: 'Plumber',
      city: 'Lagos',
      area: 'Ikeja GRA',
      rating: 4.9,
      reviewsCount: 118,
      jobsDone: 231,
      rate: 12000,
      responseTime: '30 min',
      yearsExp: 8,
      availableToday: true,
      featured: true,
      photo: 'assets/pro_plumber.jpg',
      bio: 'Precision plumbing for modern homes and offices—leak detection, PPR/copper piping, water heaters, pressure pumps, and kitchen fixture installs.',
      skills: ['Leak Detection', 'Kitchen & Bath Fixtures', 'Water Heaters', 'Pump Servicing'],
      checks: ['NIN Verified', 'Phone Verified', 'Guarantor Checked', 'Background Screened'],
      reviews: [
        { author: 'Kemi A.', date: '5 days ago', rating: 5, text: 'Fixed a hidden under-sink copper leak without breaking our cabinet. Clean work area afterward.' },
        { author: 'Bola S.', date: '3 weeks ago', rating: 5, text: 'Installed two Ariston water heaters accurately and pressure-tested everything.' }
      ]
    },
    {
      id: 'pro-3',
      name: 'Amina Yusuf',
      trade: 'Solar & Inverter',
      city: 'Abuja',
      area: 'Wuse II',
      rating: 5.0,
      reviewsCount: 89,
      jobsDone: 146,
      rate: 30000,
      responseTime: '40 min',
      yearsExp: 7,
      availableToday: true,
      featured: true,
      photo: 'assets/pro_solar.jpg',
      bio: 'Renewable energy engineer designing and installing 3kVA–15kVA hybrid solar systems, lithium battery banks, and roof-mounted panel arrays.',
      skills: ['Hybrid Inverters', 'Lithium Battery Banks', 'Roof Mounting', 'System Audits'],
      checks: ['NIN Verified', 'Phone Verified', 'Guarantor Checked', 'COREN Associate'],
      reviews: [
        { author: 'Dr. Musa B.', date: '1 week ago', rating: 5, text: 'Neat trunking, honest load audit, and our 5kVA lithium setup runs smoothly overnight.' },
        { author: 'Adaeze I.', date: '1 month ago', rating: 5, text: 'Most organized technician team I have hired in Abuja. Worth every kobo.' }
      ]
    },
    {
      id: 'pro-4',
      name: 'Seyi Adeyinka',
      trade: 'Carpenter',
      city: 'Ibadan',
      area: 'Bodija Estate',
      rating: 4.8,
      reviewsCount: 94,
      jobsDone: 173,
      rate: 15000,
      responseTime: '50 min',
      yearsExp: 11,
      availableToday: false,
      featured: true,
      photo: 'assets/pro_carpenter.jpg',
      bio: 'Custom joinery and kitchen cabinetry craftsman. Builds solid hardwood doors, wardrobes, TV consoles, office shelving, and precision repairs.',
      skills: ['Kitchen Cabinets', 'Custom Doors', 'Wardrobes', 'Furniture Repair'],
      checks: ['NIN Verified', 'Phone Verified', 'Guarantor Checked', 'Portfolio Verified'],
      reviews: [
        { author: 'Tosin F.', date: '2 weeks ago', rating: 5, text: 'Built our kitchen wall cabinets with exact measurements and soft-close hinges. Top finishing.' },
        { author: 'Dapo M.', date: '2 months ago', rating: 4.5, text: 'Slight delay on wood delivery, but craftsmanship on our dining set is outstanding.' }
      ]
    },
    {
      id: 'pro-5',
      name: 'Daniel Ojo',
      trade: 'AC Technician',
      city: 'Port Harcourt',
      area: 'GRA Phase 2',
      rating: 4.9,
      reviewsCount: 106,
      jobsDone: 215,
      rate: 12000,
      responseTime: '35 min',
      yearsExp: 7,
      availableToday: true,
      featured: true,
      photo: 'assets/pro_ac_tech.jpg',
      bio: 'Split and standing inverter AC specialist offering chemical wash servicing, R410a/R32 gas refilling, compressor diagnostics, and neat piping.',
      skills: ['Gas Refill (R32/R410)', 'Split AC Install', 'Deep Servicing', 'Inverter PCB Repair'],
      checks: ['NIN Verified', 'Phone Verified', 'Guarantor Checked', 'HVAC Certified'],
      reviews: [
        { author: 'Chidinma E.', date: '4 days ago', rating: 5, text: 'Services all four of our short-let apartments on schedule with zero mess left behind.' },
        { author: 'Uche N.', date: '3 weeks ago', rating: 5, text: 'Checked pressure with proper gauges and fixed a flaring leak other techs missed.' }
      ]
    },
    {
      id: 'pro-6',
      name: 'Grace Okon',
      trade: 'Painter',
      city: 'Lagos',
      area: 'Yaba & Surulere',
      rating: 4.8,
      reviewsCount: 64,
      jobsDone: 112,
      rate: 22000,
      responseTime: '45 min',
      yearsExp: 6,
      availableToday: true,
      featured: false,
      monoBg: '#0A3B99',
      bio: 'Interior and exterior decorative painter known for crisp masking, smooth screed preparation, damp treatment, and dust-free handover.',
      skills: ['Interior Screeding', 'Satin & Silk Finish', 'Exterior Weathercoat', 'Damp Proofing'],
      checks: ['NIN Verified', 'Phone Verified', 'Guarantor Checked'],
      reviews: [
        { author: 'Lola B.', date: '10 days ago', rating: 5, text: 'Zero paint splatters on our tiles and crisp straight edges around every cornice.' }
      ]
    },
    {
      id: 'pro-7',
      name: 'Ibrahim Garba',
      trade: 'Welder',
      city: 'Kano',
      area: 'Nasarawa GRA',
      rating: 4.9,
      reviewsCount: 73,
      jobsDone: 138,
      rate: 18000,
      responseTime: '55 min',
      yearsExp: 12,
      availableToday: true,
      featured: false,
      monoBg: '#021A56',
      bio: 'Structural metal fabricator delivering heavy-duty security gates, burglary proofing, staircase railings, solar roof racks, and on-site welding.',
      skills: ['Security Gates', 'Burglary Proof', 'Stair Railings', 'Solar Racking'],
      checks: ['NIN Verified', 'Phone Verified', 'Guarantor Checked'],
      reviews: [
        { author: 'Sadiq M.', date: '3 weeks ago', rating: 5, text: 'Built a sleek modern sliding gate with solid welds and clean anti-rust finish.' }
      ]
    },
    {
      id: 'pro-8',
      name: 'Nnamdi Eze',
      trade: 'Tiler',
      city: 'Enugu',
      area: 'Independence Layout',
      rating: 4.8,
      reviewsCount: 57,
      jobsDone: 96,
      rate: 25000,
      responseTime: '60 min',
      yearsExp: 9,
      availableToday: false,
      featured: false,
      monoBg: '#0D4FC4',
      bio: 'Porcelain, marble, and Spanish ceramic tile installer delivering laser-leveled floors, waterproof bathroom slopes, and neat epoxy grouting.',
      skills: ['Porcelain Flooring', 'Bathroom Waterproofing', 'Wall Cladding', 'Epoxy Grouting'],
      checks: ['NIN Verified', 'Phone Verified', 'Guarantor Checked'],
      reviews: [
        { author: 'Ifeanyi O.', date: '1 month ago', rating: 5, text: 'Every joint lines up evenly across the entire sitting room floor.' }
      ]
    },
    {
      id: 'pro-9',
      name: 'Kolawole Lawal',
      trade: 'Generator Tech',
      city: 'Abuja',
      area: 'Gwarinpa',
      rating: 4.9,
      reviewsCount: 128,
      jobsDone: 264,
      rate: 14000,
      responseTime: '30 min',
      yearsExp: 10,
      availableToday: true,
      featured: false,
      monoBg: '#072A75',
      bio: 'Petrol and diesel generator technician experienced with Mikano, Perkins, Sumec Firman, and Thermocool units. Servicing, ATS setup, and overhauls.',
      skills: ['Diesel Servicing', 'ATS Changeover', 'Carburetor Tuning', 'Engine Overhaul'],
      checks: ['NIN Verified', 'Phone Verified', 'Guarantor Checked'],
      reviews: [
        { author: 'Halima D.', date: '1 week ago', rating: 5, text: 'Got our 15kVA backup generator running smoothly before evening power cut.' }
      ]
    },
    {
      id: 'pro-10',
      name: 'Blessing Osagie',
      trade: 'Cleaner',
      city: 'Benin City',
      area: 'GRA',
      rating: 4.9,
      reviewsCount: 81,
      jobsDone: 189,
      rate: 12000,
      responseTime: '35 min',
      yearsExp: 5,
      availableToday: true,
      featured: false,
      monoBg: '#1652B8',
      bio: 'Post-construction, move-in, and deep residential cleaning specialist bringing eco-friendly detergents, steam tools, and a vetted two-person crew.',
      skills: ['Post-Construction Clean', 'Deep Kitchen Degreasing', 'Upholstery Steam', 'Move-In Prep'],
      checks: ['NIN Verified', 'Phone Verified', 'Guarantor Checked'],
      reviews: [
        { author: 'Osaze E.', date: '6 days ago', rating: 5, text: 'Transformed our newly renovated duplex in one day. Spotless windows and grout.' }
      ]
    }
  ];

  // ---- Seed Open Jobs ----
  const DEFAULT_JOBS = [
    {
      id: 'job-1',
      title: '5kVA Solar Inverter & 4-Panel Roof Installation',
      trade: 'Solar & Inverter',
      urgency: 'This week',
      city: 'Abuja',
      area: 'Maitama Extension',
      budget: 85000,
      hirer: 'Engr. Kabir S.',
      postedAgo: '18 mins ago',
      quotes: 4,
      desc: 'Inverter and lithium battery are already purchased. Need a neat team to fabricate rails, mount 4 panels, run armored cabling, and configure changeover.'
    },
    {
      id: 'job-2',
      title: 'Urgent Burst Pipe Under Kitchen Sink & Valve Swap',
      trade: 'Plumber',
      urgency: 'Emergency',
      city: 'Lagos',
      area: 'Victoria Island',
      budget: 25000,
      hirer: 'Folake A.',
      postedAgo: '42 mins ago',
      quotes: 3,
      desc: 'Angle valve feeding the kitchen mixer started leaking this morning. Main supply is currently shut off; need replacement today.'
    },
    {
      id: 'job-3',
      title: 'Service 3 Split AC Units (1.5HP) & Top Up Gas',
      trade: 'AC Technician',
      urgency: 'This week',
      city: 'Port Harcourt',
      area: 'Peter Odili Road',
      budget: 38000,
      hirer: 'Rukky M.',
      postedAgo: '2 hrs ago',
      quotes: 5,
      desc: 'Routine annual wash and pressure check for two bedrooms and lounge units. One bedroom unit blows mildly cool air.'
    },
    {
      id: 'job-4',
      title: 'Rewire 2-Bedroom Flat DB Board & Add Surge Protector',
      trade: 'Electrician',
      urgency: 'Flexible',
      city: 'Lagos',
      area: 'Gbagada Phase 2',
      budget: 45000,
      hirer: 'Chinedu P.',
      postedAgo: '4 hrs ago',
      quotes: 2,
      desc: 'Looking to replace old wooden fuse board with modern 12-way metal DB, label breakers properly, and install whole-home voltage protection.'
    }
  ];

  // ---- How It Works Steps ----
  const HOW_STEPS = {
    hirer: [
      { num: '01', title: 'Search or post your task', body: 'Browse NIN-verified tradespeople by city and rating, or post a quick job brief with your budget and preferred timing.' },
      { num: '02', title: 'Compare transparent rates', body: 'Review starting call-out prices, past hirer reviews, and incoming quotes. Pick the pro that fits your budget and schedule.' },
      { num: '03', title: 'Pay safely on completion', body: 'Fund the agreed amount into GetLabour Escrow. We release payment to the artisan only after you inspect and approve the work.' }
    ],
    artisan: [
      { num: '01', title: 'List your trade for free', body: 'Create your profile in minutes, set your service areas and call-out rate, and complete our quick NIN & guarantor check.' },
      { num: '02', title: 'Win nearby jobs daily', body: 'Receive direct booking requests or submit quotes on open projects listed on the live job board in your city.' },
      { num: '03', title: 'Guaranteed fast payouts', body: 'No more chasing unpaid balances. Escrow locks client funds before you begin, and payouts settle within 24 hours of sign-off.' }
    ]
  };

  // ---- Default Seed Conversations & Account ----
  const DEFAULT_CHATS = [
    {
      id: 'chat-pro-1',
      proId: 'pro-1',
      name: 'Tunde Balogun',
      trade: 'Electrician',
      photo: 'assets/pro_electrician.jpg',
      unread: 1,
      messages: [
        { from: 'in', text: 'Good afternoon! I saw your request about the DB board inspection in Lekki.', time: '10:12 AM' },
        { from: 'out', text: 'Hi Tunde, yes — the kitchen breaker trips whenever the microwave runs.', time: '10:14 AM' },
        { from: 'in', text: 'That sounds like an overloaded circuit or loose breaker terminal. I can check it today by 2pm for ₦15,000 call-out.', time: '10:16 AM' }
      ]
    },
    {
      id: 'chat-pro-3',
      proId: 'pro-3',
      name: 'Amina Yusuf',
      trade: 'Solar & Inverter',
      photo: 'assets/pro_solar.jpg',
      unread: 1,
      messages: [
        { from: 'in', text: 'Hello! Thanks for checking my profile. What inverter capacity are you planning to install?', time: 'Yesterday' },
        { from: 'in', text: 'If you share your daily appliance list, I can send a clean load breakdown here.', time: 'Yesterday' }
      ]
    },
    {
      id: 'chat-pro-2',
      proId: 'pro-2',
      name: 'Chukwudi Nwosu',
      trade: 'Plumber',
      photo: 'assets/pro_plumber.jpg',
      unread: 0,
      messages: [
        { from: 'out', text: 'Hi Chukwudi, do you carry angle valves and braided hoses for kitchen mixers?', time: 'Mon' },
        { from: 'in', text: 'Yes, I always keep stainless valves and PTFE tape in my kit. Let me know when you want me to come by.', time: 'Mon' }
      ]
    }
  ];

  const DEFAULT_ACCOUNT = {
    name: 'Guest Hirer',
    phone: '+234 803 555 0192',
    email: 'guest@getlabour.com',
    city: 'Lagos',
    role: 'Hirer',
    prefs: {
      jobAlerts: true,
      chatNotifs: true,
      escrowUpdates: true
    }
  };

  function getProBadgeId(pro) {
    const map = {
      'pro-1': 'GL-V-1042',
      'pro-2': 'GL-V-1055',
      'pro-3': 'GL-V-1089',
      'pro-4': 'GL-V-1104',
      'pro-5': 'GL-V-1128',
      'pro-6': 'GL-V-1151',
      'pro-7': 'GL-V-1166',
      'pro-8': 'GL-V-1182',
      'pro-9': 'GL-V-1209',
      'pro-10': 'GL-V-1234'
    };
    if (map[pro.id]) return map[pro.id];
    const tail = String(pro.id).replace(/\D/g, '').slice(-4) || '9001';
    return 'GL-V-' + tail;
  }

  // ---- State Management ----
  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        customPros: Array.isArray(saved.customPros) ? saved.customPros : [],
        customJobs: Array.isArray(saved.customJobs) ? saved.customJobs : [],
        bookings: Array.isArray(saved.bookings) ? saved.bookings : [],
        quotes: Array.isArray(saved.quotes) ? saved.quotes : [],
        quoteCounts: saved.quoteCounts && typeof saved.quoteCounts === 'object' ? saved.quoteCounts : {},
        chats: Array.isArray(saved.chats) ? saved.chats : JSON.parse(JSON.stringify(DEFAULT_CHATS)),
        verification: saved.verification && typeof saved.verification === 'object'
          ? {
              phone: Boolean(saved.verification.phone),
              nin: Boolean(saved.verification.nin),
              ninMasked: saved.verification.ninMasked || '',
              address: Boolean(saved.verification.address),
              addressText: saved.verification.addressText || ''
            }
          : { phone: true, nin: false, ninMasked: '', address: false, addressText: '' },
        account: saved.account && typeof saved.account === 'object'
          ? {
              ...DEFAULT_ACCOUNT,
              ...saved.account,
              prefs: { ...DEFAULT_ACCOUNT.prefs, ...(saved.account.prefs || {}) }
            }
          : JSON.parse(JSON.stringify(DEFAULT_ACCOUNT))
      };
    } catch {
      return {
        customPros: [],
        customJobs: [],
        bookings: [],
        quotes: [],
        quoteCounts: {},
        chats: JSON.parse(JSON.stringify(DEFAULT_CHATS)),
        verification: { phone: true, nin: false, ninMasked: '', address: false, addressText: '' },
        account: JSON.parse(JSON.stringify(DEFAULT_ACCOUNT))
      };
    }
  }

  let state = loadState();
  let filters = { trade: '', city: '', search: '', sort: 'featured', availableOnly: false };
  let showAllPros = false;
  let currentDrawerTab = 'bookings';
  let activeProfileId = null;
  let selectedPkgIdx = 0;
  let activeChatId = state.chats[0]?.id || null;
  let currentVerifyTab = 'my-kyc';
  let lastLookupResult = null;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  function getAllPros() {
    return [...state.customPros, ...DEFAULT_PROS];
  }

  function getAllJobs() {
    return [...state.customJobs, ...DEFAULT_JOBS].map(job => ({
      ...job,
      quotes: (job.quotes || 0) + (state.quoteCounts[job.id] || 0)
    }));
  }

  // ---- Formatting Helpers ----
  function naira(num) {
    return '₦' + Number(num).toLocaleString('en-NG');
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getInitials(name) {
    return String(name || 'GL')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(w => w[0]?.toUpperCase() || '')
      .join('');
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `${ICONS.checkCircle}<span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 220ms ease';
      setTimeout(() => toast.remove(), 240);
    }, 3600);
  }

  // ---- Populate Select Dropdowns ----
  function populateTradeSelects() {
    const options = TRADES.map(t => `<option value="${escapeHtml(t.name)}">${escapeHtml(t.name)}</option>`).join('');
    document.getElementById('filter-trade').innerHTML = `<option value="">All trades</option>${options}`;
    document.getElementById('job-filter-trade').innerHTML = `<option value="">All open trades</option>${options}`;
    document.getElementById('est-trade').innerHTML = options;
    document.getElementById('job-trade-input').innerHTML = options;
    document.getElementById('pro-trade-select').innerHTML = options;
  }

  // ---- Render Trade Category Tiles ----
  function renderTrades() {
    const grid = document.getElementById('trades-grid');
    grid.innerHTML = TRADES.map(t => `
      <button type="button" class="trade-tile ${filters.trade === t.name ? 'active' : ''}" data-trade-tile="${escapeHtml(t.name)}">
        <span class="trade-tile-icon" aria-hidden="true">${ICONS[t.icon]}</span>
        <div>
          <div class="trade-tile-name">${escapeHtml(t.name)}</div>
          <div class="trade-tile-meta">From ${naira(t.fromRate)} · ${t.count} pros</div>
        </div>
      </button>
    `).join('');

    grid.querySelectorAll('[data-trade-tile]').forEach(btn => {
      btn.addEventListener('click', () => {
        const trade = btn.getAttribute('data-trade-tile');
        filters.trade = filters.trade === trade ? '' : trade;
        filters.search = '';
        document.getElementById('filter-trade').value = filters.trade;
        document.getElementById('hero-trade-input').value = '';
        showAllPros = Boolean(filters.trade);
        renderTrades();
        renderPros();
        document.getElementById('find-pros').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // ---- Render Pros Directory ----
  function renderPros() {
    const grid = document.getElementById('pros-grid');
    const countLabel = document.getElementById('pros-count-label');
    const resetBtn = document.getElementById('reset-filters-btn');
    const toggleBtn = document.getElementById('toggle-all-pros-btn');

    let list = getAllPros().filter(pro => {
      if (filters.trade && pro.trade !== filters.trade) return false;
      if (filters.city && pro.city !== filters.city) return false;
      if (filters.availableOnly && !pro.availableToday) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const hay = `${pro.name} ${pro.trade} ${pro.city} ${pro.area} ${pro.bio} ${(pro.skills || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filters.sort === 'rating') {
      list.sort((a, b) => b.rating - a.rating || b.jobsDone - a.jobsDone);
    } else if (filters.sort === 'price-low') {
      list.sort((a, b) => a.rate - b.rate);
    } else if (filters.sort === 'jobs') {
      list.sort((a, b) => b.jobsDone - a.jobsDone);
    } else {
      list.sort((a, b) => (b.isCustom ? 2 : b.featured ? 1 : 0) - (a.isCustom ? 2 : a.featured ? 1 : 0));
    }

    const hasFilters = Boolean(filters.trade || filters.city || filters.search || filters.availableOnly || filters.sort !== 'featured');
    resetBtn.hidden = !hasFilters;

    const displayed = (!showAllPros && !hasFilters) ? list.slice(0, 5) : list;
    const includeCtaCard = !showAllPros && !hasFilters && displayed.length === 5;

    countLabel.textContent = list.length === 0
      ? '0 pros match'
      : `Showing ${displayed.length} of ${list.length} verified ${list.length === 1 ? 'pro' : 'pros'}`;

    if (hasFilters || list.length <= 5) {
      toggleBtn.hidden = true;
    } else {
      toggleBtn.hidden = false;
      toggleBtn.textContent = showAllPros ? 'Show featured pros' : `Show all ${list.length} professionals`;
    }

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No matching pros right now</h3>
          <p>Try clearing your filters or post a custom job and we'll alert artisans near you.</p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline" id="empty-reset-btn">Reset filters</button>
            <button type="button" class="btn btn-primary" id="empty-post-btn">Post a Job Instead</button>
          </div>
        </div>
      `;
      document.getElementById('empty-reset-btn').addEventListener('click', resetFilters);
      document.getElementById('empty-post-btn').addEventListener('click', () => openPostJobModal(filters.trade, filters.city));
      return;
    }

    const cardsHtml = displayed.map(pro => {
      const mediaHtml = pro.photo
        ? `<img src="${escapeHtml(pro.photo)}" alt="${escapeHtml(pro.name)} — ${escapeHtml(pro.trade)}" loading="lazy" />`
        : `<div class="pro-media-monogram" style="--mono-bg:${pro.monoBg || '#021A56'}">
             <span class="pro-monogram-initials">${escapeHtml(getInitials(pro.name))}</span>
             <span class="pro-monogram-trade">${escapeHtml(pro.trade)}</span>
           </div>`;

      return `
        <article class="pro-card">
          <div class="pro-media">
            ${mediaHtml}
            <span class="pro-media-badge ${pro.availableToday ? '' : 'busy'}">
              ${pro.availableToday ? ICONS.check : ICONS.clock}
              ${pro.availableToday ? 'Available today' : 'Next slot tomorrow'}
            </span>
          </div>
          <div class="pro-body">
            <div class="pro-head">
              <div>
                <h3 class="pro-name">
                  ${escapeHtml(pro.name)}
                  <span class="verified-check" title="NIN &amp; Trade Verified">${ICONS.verified}</span>
                </h3>
                <div class="pro-trade">${escapeHtml(pro.trade)} · ${pro.yearsExp} yrs exp</div>
              </div>
              <div class="pro-rating" aria-label="Rated ${pro.rating} out of 5">
                ${ICONS.star}
                <span>${Number(pro.rating).toFixed(1)}</span>
              </div>
            </div>
            <div class="pro-location">
              ${ICONS.pin}
              <span>${escapeHtml(pro.area)}, ${escapeHtml(pro.city)}</span>
            </div>
            <p class="pro-bio">${escapeHtml(pro.bio)}</p>
            <div class="pro-meta-row">
              <div class="pro-price">
                <span>From </span><strong>${naira(pro.rate)}</strong>
              </div>
              <span>${pro.jobsDone} jobs · ~${escapeHtml(pro.responseTime)}</span>
            </div>
            <div class="pro-actions">
              <button type="button" class="btn btn-outline btn-sm" data-view-pro="${escapeHtml(pro.id)}">View Profile</button>
              <button type="button" class="btn btn-primary btn-sm" data-book-pro="${escapeHtml(pro.id)}">Book Now</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    const ctaCardHtml = includeCtaCard ? `
      <aside class="pro-cta-card">
        <div>
          <span class="pro-cta-eyebrow">Grow Your Business</span>
          <h3>Are you a skilled artisan or technician?</h3>
          <p>List your trade on GetLabour.com for free and connect with verified homeowners and offices in your city.</p>
          <ul class="pro-cta-perks">
            <li>${ICONS.check} Zero signup or listing fee</li>
            <li>${ICONS.check} Escrow-protected weekly payouts</li>
            <li>${ICONS.check} Build verified customer reviews</li>
          </ul>
        </div>
        <button type="button" class="btn btn-primary btn-full" id="grid-join-pro-btn">Join as a Verified Pro</button>
      </aside>
    ` : '';

    grid.innerHTML = cardsHtml + ctaCardHtml;

    grid.querySelectorAll('[data-view-pro]').forEach(btn => {
      btn.addEventListener('click', () => openProfileModal(btn.getAttribute('data-view-pro'), false));
    });
    grid.querySelectorAll('[data-book-pro]').forEach(btn => {
      btn.addEventListener('click', () => openProfileModal(btn.getAttribute('data-book-pro'), true));
    });
    const gridJoin = document.getElementById('grid-join-pro-btn');
    if (gridJoin) gridJoin.addEventListener('click', () => openModal('join-pro-modal'));
  }

  function resetFilters() {
    filters = { trade: '', city: '', search: '', sort: 'featured', availableOnly: false };
    document.getElementById('filter-trade').value = '';
    document.getElementById('filter-city').value = '';
    document.getElementById('filter-sort').value = 'featured';
    document.getElementById('hero-trade-input').value = '';
    document.getElementById('hero-city-select').value = '';
    const availBtn = document.getElementById('filter-available-btn');
    availBtn.classList.remove('active');
    availBtn.setAttribute('aria-pressed', 'false');
    renderTrades();
    renderPros();
  }

  // ---- Render Live Job Board ----
  function renderJobs() {
    const grid = document.getElementById('jobs-grid');
    const selectedTrade = document.getElementById('job-filter-trade').value;
    const jobs = getAllJobs().filter(j => !selectedTrade || j.trade === selectedTrade);

    if (jobs.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>No open jobs in ${escapeHtml(selectedTrade)} yet</h3>
          <p>Post the first job brief for this category and receive quotes from verified pros.</p>
          <button type="button" class="btn btn-primary" id="empty-board-post">Post a Job</button>
        </div>
      `;
      document.getElementById('empty-board-post').addEventListener('click', () => openPostJobModal(selectedTrade));
      return;
    }

    grid.innerHTML = jobs.map(job => {
      const urgClass = job.urgency === 'Emergency' ? 'badge-urgent' : job.urgency === 'This week' ? 'badge-week' : 'badge-flex';
      return `
        <article class="job-card ${job.isNew ? 'is-new' : ''}">
          <div class="job-top">
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <span class="badge badge-trade">${escapeHtml(job.trade)}</span>
              <span class="badge ${urgClass}">${escapeHtml(job.urgency)}</span>
              ${job.isNew ? '<span class="badge" style="background:var(--brand); color:#fff;">New</span>' : ''}
            </div>
            <span class="job-time">${escapeHtml(job.postedAgo)}</span>
          </div>
          <h3 class="job-title">${escapeHtml(job.title)}</h3>
          <p class="job-desc">${escapeHtml(job.desc)}</p>
          <div class="job-meta">
            <span class="job-meta-item">${ICONS.pin} ${escapeHtml(job.area)}, ${escapeHtml(job.city)}</span>
            <span class="job-meta-item">${ICONS.users} ${job.quotes} ${job.quotes === 1 ? 'quote' : 'quotes'}</span>
            <span class="job-meta-item">By ${escapeHtml(job.hirer)}</span>
          </div>
          <div class="job-bottom">
            <div class="job-budget">
              ${naira(job.budget)}
              <span>Target budget</span>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-quote-job="${escapeHtml(job.id)}">Submit Quote</button>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-quote-job]').forEach(btn => {
      btn.addEventListener('click', () => openQuoteModal(btn.getAttribute('data-quote-job')));
    });
  }

  // ---- Render How It Works ----
  function renderHowItWorks(role) {
    const grid = document.getElementById('steps-grid');
    grid.innerHTML = HOW_STEPS[role].map(s => `
      <div class="step-card">
        <div class="step-num">${s.num}</div>
        <h3>${escapeHtml(s.title)}</h3>
        <p>${escapeHtml(s.body)}</p>
      </div>
    `).join('');
  }

  // ---- Interactive Cost Estimator ----
  function updateEstimator() {
    const tradeName = document.getElementById('est-trade').value;
    const scope = document.getElementById('est-scope').value;
    const city = document.getElementById('est-city').value;

    const trade = TRADES.find(t => t.name === tradeName) || TRADES[0];
    const scopeMult = scope === 'minor' ? 0.65 : scope === 'major' ? 2.6 : 1;
    const cityMult = CITY_MULT[city] || 1;

    const min = Math.round((trade.baseMin * scopeMult * cityMult) / 1000) * 1000;
    const max = Math.round((trade.baseMax * scopeMult * cityMult) / 1000) * 1000;
    const dur = scope === 'minor' ? '1–2 hrs est.' : scope === 'major' ? '2–4 days est.' : trade.dur;

    document.getElementById('est-output').textContent = `${naira(min)} – ${naira(max)}`;
    document.getElementById('est-duration').textContent = dur;
    return { tradeName, city, mid: Math.round((min + max) / 2 / 1000) * 1000 };
  }

  // ---- Modal Helpers ----
  function openModal(id) {
    document.getElementById(id).classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeModal(id) {
    document.getElementById(id).classList.remove('open');
    if (!document.querySelector('.modal-backdrop.open, .drawer-backdrop.open')) {
      document.body.classList.remove('modal-open');
    }
  }

  // ---- Profile & Booking Modal ----
  function openProfileModal(proId, scrollToBooking) {
    const pro = getAllPros().find(p => p.id === proId);
    if (!pro) return;
    activeProfileId = pro.id;
    selectedPkgIdx = 0;

    const packages = [
      { label: 'Inspection / Call-out', price: pro.rate, note: 'On-site diagnosis & quote' },
      { label: 'Standard Repair', price: Math.round((pro.rate * 1.9) / 1000) * 1000, note: 'Typical 2–4 hr job labour' },
      { label: 'Full-Day Hire', price: Math.round((pro.rate * 3.4) / 1000) * 1000, note: 'Up to 8 hrs on site' }
    ];

    document.getElementById('profile-modal-title').textContent = pro.name;
    document.getElementById('profile-modal-subtitle').textContent = `${pro.trade} · ${pro.area}, ${pro.city}`;

    const mediaHtml = pro.photo
      ? `<img src="${escapeHtml(pro.photo)}" alt="${escapeHtml(pro.name)}" />`
      : `<div class="pro-media-monogram" style="--mono-bg:${pro.monoBg || '#021A56'}; height:100%;">
           <span class="pro-monogram-initials">${escapeHtml(getInitials(pro.name))}</span>
         </div>`;

    const body = document.getElementById('profile-modal-body');
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

    body.innerHTML = `
      <div class="profile-hero">
        <div class="profile-photo">${mediaHtml}</div>
        <div>
          <p style="font-size:14.5px; color:var(--ink-body); line-height:1.58;">${escapeHtml(pro.bio)}</p>
          <div class="profile-badges">
            ${(pro.checks || ['NIN Verified', 'Phone Verified']).map(c => `<span class="ver-badge">${ICONS.shield} ${escapeHtml(c)}</span>`).join('')}
          </div>
          <div class="profile-stats">
            <span><strong>${Number(pro.rating).toFixed(1)}</strong> (${pro.reviewsCount} reviews)</span>
            <span><strong>${pro.jobsDone}</strong> jobs completed</span>
            <span><strong>${pro.yearsExp} yrs</strong> experience</span>
            <span>Replies in <strong>~${escapeHtml(pro.responseTime)}</strong></span>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:14px;">
            <button type="button" class="btn btn-outline btn-sm" id="profile-message-btn">Message ${escapeHtml(pro.name.split(' ')[0])}</button>
            <button type="button" class="btn btn-ghost btn-sm" id="profile-verify-btn" style="border:1px solid var(--border-light);">Badge ID: ${escapeHtml(getProBadgeId(pro))}</button>
          </div>
        </div>
      </div>

      <div class="modal-section-title">Select a service package</div>
      <div class="packages-grid" id="booking-packages">
        ${packages.map((pkg, idx) => `
          <button type="button" class="package-option ${idx === 0 ? 'selected' : ''}" data-pkg-idx="${idx}">
            <strong>${escapeHtml(pkg.label)}</strong>
            <span class="pkg-price">${naira(pkg.price)}</span>
            <span>${escapeHtml(pkg.note)}</span>
          </button>
        `).join('')}
      </div>

      <form id="booking-form" class="form-grid" style="margin-top:18px;">
        <div class="form-group">
          <label for="book-date">Preferred date *</label>
          <input type="date" id="book-date" class="input" required value="${tomorrow}" />
        </div>
        <div class="form-group">
          <label for="book-time">Time window *</label>
          <select id="book-time" class="select">
            <option value="Morning (8am – 12pm)">Morning (8am – 12pm)</option>
            <option value="Afternoon (12pm – 4pm)">Afternoon (12pm – 4pm)</option>
            <option value="Evening (4pm – 6pm)">Evening (4pm – 6pm)</option>
          </select>
        </div>
        <div class="form-group">
          <label for="book-hirer">Your name *</label>
          <input type="text" id="book-hirer" class="input" required placeholder="e.g., Adewale Martins" />
        </div>
        <div class="form-group">
          <label for="book-phone">Phone number *</label>
          <input type="tel" id="book-phone" class="input" required placeholder="0803 000 0000" />
        </div>
        <div class="form-group full">
          <label for="book-address">Service address *</label>
          <input type="text" id="book-address" class="input" required placeholder="Street address, estate or landmark in ${escapeHtml(pro.city)}" />
        </div>
        <div class="form-group full">
          <label for="book-notes">Task details (optional)</label>
          <textarea id="book-notes" class="textarea" style="min-height:70px;" placeholder="Share anything that helps ${escapeHtml(pro.name.split(' ')[0])} come prepared..."></textarea>
        </div>
        <div class="form-group full" style="margin-top:4px;">
          <button type="submit" class="btn btn-primary btn-lg btn-full" id="confirm-booking-btn">
            Request Booking — ${naira(packages[0].price)} (Escrow Protected)
          </button>
        </div>
      </form>

      ${pro.reviews && pro.reviews.length ? `
        <div class="modal-section-title">Recent hirer reviews</div>
        <div class="reviews-list">
          ${pro.reviews.map(r => `
            <div class="review-item">
              <div class="review-item-head">
                <span>${escapeHtml(r.author)} · ★ ${r.rating}</span>
                <span style="font-weight:400; color:var(--ink-subtle); font-size:12px;">${escapeHtml(r.date)}</span>
              </div>
              <p style="color:var(--ink-muted);">${escapeHtml(r.text)}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;

    body.querySelectorAll('[data-pkg-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedPkgIdx = Number(btn.getAttribute('data-pkg-idx'));
        body.querySelectorAll('[data-pkg-idx]').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        document.getElementById('confirm-booking-btn').textContent =
          `Request Booking — ${naira(packages[selectedPkgIdx].price)} (Escrow Protected)`;
      });
    });

    document.getElementById('booking-form').addEventListener('submit', e => {
      e.preventDefault();
      const pkg = packages[selectedPkgIdx];
      const ref = 'GL-2026-' + Math.floor(1000 + Math.random() * 9000);
      const booking = {
        id: ref,
        proName: pro.name,
        trade: pro.trade,
        pkgLabel: pkg.label,
        price: pkg.price,
        date: document.getElementById('book-date').value,
        time: document.getElementById('book-time').value,
        address: document.getElementById('book-address').value.trim(),
        hirer: document.getElementById('book-hirer').value.trim(),
        status: 'Confirmed'
      };
      state.bookings.unshift(booking);
      saveState();
      updateActivityCounts();

      body.innerHTML = `
        <div class="booking-confirm">
          <div class="confirm-icon">${ICONS.checkCircle}</div>
          <h3>Booking request confirmed</h3>
          <p style="color:var(--ink-muted); margin-top:6px;">
            ${escapeHtml(pro.name)} has been notified for <strong>${escapeHtml(booking.date)}</strong> (${escapeHtml(booking.time)}).
          </p>
          <div class="confirm-ref">${escapeHtml(ref)}</div>
          <p style="font-size:13.5px; color:var(--ink-muted); max-width:420px; margin:4px auto 22px;">
            ${escapeHtml(pkg.label)} · <strong>${naira(pkg.price)}</strong> held safely under GetLabour Escrow until you confirm completion.
          </p>
          <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
            <button type="button" class="btn btn-outline" id="confirm-view-activity">View My Activity</button>
            <button type="button" class="btn btn-primary" id="confirm-done-btn">Done</button>
          </div>
        </div>
      `;
      document.getElementById('confirm-done-btn').addEventListener('click', () => closeModal('profile-modal'));
      document.getElementById('confirm-view-activity').addEventListener('click', () => {
        closeModal('profile-modal');
        openActivityDrawer('bookings');
      });
      showToast(`Booked ${pro.name} (${ref})`);
    });

    openModal('profile-modal');
    if (scrollToBooking) {
      setTimeout(() => {
        document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 150);
    }
  }

  // ---- Post a Job Modal ----
  function openPostJobModal(prefillTrade, prefillCity, prefillBudget) {
    if (prefillTrade) document.getElementById('job-trade-input').value = prefillTrade;
    if (prefillCity) document.getElementById('job-city-input').value = prefillCity;
    if (prefillBudget) document.getElementById('job-budget-input').value = prefillBudget;
    openModal('post-job-modal');
  }

  // ---- Submit Quote Modal ----
  function openQuoteModal(jobId) {
    const job = getAllJobs().find(j => j.id === jobId);
    if (!job) return;
    document.getElementById('quote-job-id').value = job.id;
    document.getElementById('quote-modal-job-label').textContent = `${job.title} · Target ${naira(job.budget)}`;
    document.getElementById('quote-amount').value = job.budget;
    openModal('quote-modal');
  }

  // ---- Activity Drawer ----
  function updateActivityCounts() {
    const b = state.bookings.length;
    const j = state.customJobs.length;
    const q = state.quotes.length;
    const total = b + j + q;

    const pill = document.getElementById('activity-count');
    pill.textContent = total;
    pill.classList.toggle('has-items', total > 0);
    document.getElementById('mobile-activity-count').textContent = total;
    document.getElementById('tab-count-bookings').textContent = b;
    document.getElementById('tab-count-jobs').textContent = j;
    document.getElementById('tab-count-quotes').textContent = q;
  }

  function openActivityDrawer(tab) {
    currentDrawerTab = tab || currentDrawerTab;
    document.querySelectorAll('[data-drawer-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-drawer-tab') === currentDrawerTab);
    });
    renderDrawerContent();
    document.getElementById('activity-drawer').classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeActivityDrawer() {
    document.getElementById('activity-drawer').classList.remove('open');
    if (!document.querySelector('.modal-backdrop.open')) {
      document.body.classList.remove('modal-open');
    }
  }

  function renderDrawerContent() {
    const body = document.getElementById('drawer-body');
    if (currentDrawerTab === 'bookings') {
      if (!state.bookings.length) {
        body.innerHTML = `<div class="empty-state" style="padding:40px 20px;"><h3>No bookings yet</h3><p>Book a verified tradesperson and track your escrow-protected appointment here.</p></div>`;
        return;
      }
      body.innerHTML = state.bookings.map(b => `
        <div class="activity-item">
          <div class="activity-item-head">
            <div>
              <h4>${escapeHtml(b.proName)}</h4>
              <p>${escapeHtml(b.trade)} · ${escapeHtml(b.pkgLabel)}</p>
            </div>
            <span class="status-pill ${b.status === 'Completed' ? 'status-done' : 'status-confirmed'}">${escapeHtml(b.status)}</span>
          </div>
          <p>${escapeHtml(b.date)} · ${escapeHtml(b.time)}<br/>${escapeHtml(b.address)}</p>
          <div class="activity-item-foot">
            <strong>${naira(b.price)} · ${escapeHtml(b.id)}</strong>
            ${b.status !== 'Completed'
              ? `<button type="button" class="reset-link" data-complete-booking="${escapeHtml(b.id)}">Mark Completed</button>`
              : `<span style="color:var(--trust); font-weight:600;">Payout released</span>`}
          </div>
        </div>
      `).join('');
      body.querySelectorAll('[data-complete-booking]').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = state.bookings.find(x => x.id === btn.getAttribute('data-complete-booking'));
          if (item) {
            item.status = 'Completed';
            saveState();
            renderDrawerContent();
            showToast('Job marked complete — Escrow payout released.');
          }
        });
      });
    } else if (currentDrawerTab === 'jobs') {
      if (!state.customJobs.length) {
        body.innerHTML = `<div class="empty-state" style="padding:40px 20px;"><h3>No posted jobs yet</h3><p>Post a custom request to appear live on the job board and collect artisan quotes.</p></div>`;
        return;
      }
      body.innerHTML = state.customJobs.map(j => `
        <div class="activity-item">
          <div class="activity-item-head">
            <div>
              <h4>${escapeHtml(j.title)}</h4>
              <p>${escapeHtml(j.trade)} · ${escapeHtml(j.area)}, ${escapeHtml(j.city)}</p>
            </div>
            <span class="status-pill status-open">Open</span>
          </div>
          <p>${escapeHtml(j.desc)}</p>
          <div class="activity-item-foot">
            <strong>${naira(j.budget)} target</strong>
            <span>${(j.quotes || 0) + (state.quoteCounts[j.id] || 0)} quotes</span>
          </div>
        </div>
      `).join('');
    } else {
      if (!state.quotes.length) {
        body.innerHTML = `<div class="empty-state" style="padding:40px 20px;"><h3>No quotes sent yet</h3><p>Click "Submit Quote" on any request in the Live Job Board to track your bids here.</p></div>`;
        return;
      }
      body.innerHTML = state.quotes.map(q => `
        <div class="activity-item">
          <div class="activity-item-head">
            <div>
              <h4>${escapeHtml(q.jobTitle)}</h4>
              <p>From ${escapeHtml(q.proName)} · ${escapeHtml(q.eta)}</p>
            </div>
            <span class="status-pill status-sent">Sent</span>
          </div>
          <p>${escapeHtml(q.note)}</p>
          <div class="activity-item-foot">
            <strong>Your quote: ${naira(q.amount)}</strong>
            <span>Just now</span>
          </div>
        </div>
      `).join('');
    }
  }

  // ---- Wire Events ----
  function initEvents() {
    // Sticky header scroll state
    const header = document.getElementById('site-header');
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });

    // Mobile menu toggle
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileNav = document.getElementById('mobile-nav');
    mobileBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
    mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      mobileNav.classList.remove('open');
      mobileBtn.setAttribute('aria-expanded', 'false');
    }));

    // Hero search
    document.getElementById('hero-search-form').addEventListener('submit', e => {
      e.preventDefault();
      const raw = document.getElementById('hero-trade-input').value.trim();
      const city = document.getElementById('hero-city-select').value;
      const exactTrade = TRADES.find(t => t.name.toLowerCase() === raw.toLowerCase());
      filters.trade = exactTrade ? exactTrade.name : '';
      filters.search = exactTrade ? '' : raw;
      filters.city = city;
      document.getElementById('filter-trade').value = filters.trade;
      document.getElementById('filter-city').value = filters.city;
      showAllPros = true;
      renderTrades();
      renderPros();
      document.getElementById('find-pros').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Quick search tags
    document.querySelectorAll('[data-quick-trade]').forEach(btn => {
      btn.addEventListener('click', () => {
        const trade = btn.getAttribute('data-quick-trade');
        filters.trade = trade;
        filters.search = '';
        document.getElementById('filter-trade').value = trade;
        showAllPros = true;
        renderTrades();
        renderPros();
        document.getElementById('find-pros').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Trade clear button
    document.getElementById('clear-trade-btn').addEventListener('click', () => {
      filters.trade = '';
      document.getElementById('filter-trade').value = '';
      showAllPros = true;
      renderTrades();
      renderPros();
      document.getElementById('find-pros').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Directory filters
    document.getElementById('filter-trade').addEventListener('change', e => {
      filters.trade = e.target.value;
      renderTrades();
      renderPros();
    });
    document.getElementById('filter-city').addEventListener('change', e => {
      filters.city = e.target.value;
      renderPros();
    });
    document.getElementById('filter-sort').addEventListener('change', e => {
      filters.sort = e.target.value;
      renderPros();
    });
    document.getElementById('filter-available-btn').addEventListener('click', e => {
      filters.availableOnly = !filters.availableOnly;
      e.currentTarget.classList.toggle('active', filters.availableOnly);
      e.currentTarget.setAttribute('aria-pressed', String(filters.availableOnly));
      renderPros();
    });
    document.getElementById('reset-filters-btn').addEventListener('click', resetFilters);
    document.getElementById('toggle-all-pros-btn').addEventListener('click', () => {
      showAllPros = !showAllPros;
      renderPros();
    });

    // Job Board filter
    document.getElementById('job-filter-trade').addEventListener('change', renderJobs);

    // How it works role switcher
    document.querySelectorAll('[data-role]').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('[data-role]').forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        renderHowItWorks(tab.getAttribute('data-role'));
      });
    });

    // Cost estimator
    ['est-trade', 'est-scope', 'est-city'].forEach(id => {
      document.getElementById(id).addEventListener('change', updateEstimator);
    });
    document.getElementById('est-post-job-btn').addEventListener('click', () => {
      const res = updateEstimator();
      openPostJobModal(res.tradeName, res.city, res.mid);
    });

    // Modal triggers
    ['nav-post-job-btn', 'mobile-post-job-btn', 'directory-post-job-btn', 'board-post-job-btn', 'footer-post-job-btn'].forEach(id => {
      document.getElementById(id).addEventListener('click', () => {
        mobileNav.classList.remove('open');
        openPostJobModal();
      });
    });
    ['nav-join-pro-btn', 'mobile-join-pro-btn', 'banner-join-pro-btn', 'footer-join-pro-btn'].forEach(id => {
      document.getElementById(id).addEventListener('click', () => {
        mobileNav.classList.remove('open');
        openModal('join-pro-modal');
      });
    });
    ['open-activity-btn', 'mobile-activity-btn'].forEach(id => {
      document.getElementById(id).addEventListener('click', () => {
        mobileNav.classList.remove('open');
        openActivityDrawer('bookings');
      });
    });
    document.getElementById('close-activity-btn').addEventListener('click', closeActivityDrawer);

    // Drawer tabs
    document.querySelectorAll('[data-drawer-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        currentDrawerTab = tab.getAttribute('data-drawer-tab');
        document.querySelectorAll('[data-drawer-tab]').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderDrawerContent();
      });
    });

    // Close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach(btn => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });
    document.querySelectorAll('.modal-backdrop').forEach(bd => {
      bd.addEventListener('click', e => {
        if (e.target === bd) closeModal(bd.id);
      });
    });
    document.getElementById('activity-drawer').addEventListener('click', e => {
      if (e.target.id === 'activity-drawer') closeActivityDrawer();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach(m => closeModal(m.id));
        closeActivityDrawer();
      }
    });

    // Post a Job Form Submission
    document.getElementById('post-job-form').addEventListener('submit', e => {
      e.preventDefault();
      const job = {
        id: 'job-' + Date.now(),
        title: document.getElementById('job-title-input').value.trim(),
        trade: document.getElementById('job-trade-input').value,
        urgency: document.getElementById('job-urgency-input').value,
        city: document.getElementById('job-city-input').value,
        area: document.getElementById('job-area-input').value.trim(),
        budget: Number(document.getElementById('job-budget-input').value),
        hirer: document.getElementById('job-hirer-name').value.trim(),
        desc: document.getElementById('job-desc-input').value.trim(),
        postedAgo: 'Just now',
        quotes: 0,
        isNew: true
      };
      state.customJobs.unshift(job);
      saveState();
      updateActivityCounts();
      document.getElementById('job-filter-trade').value = '';
      renderJobs();
      e.target.reset();
      closeModal('post-job-modal');
      showToast('Job published live on GetLabour Job Board!');
      document.getElementById('job-board').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Submit Quote Form Submission
    document.getElementById('quote-form').addEventListener('submit', e => {
      e.preventDefault();
      const jobId = document.getElementById('quote-job-id').value;
      const job = getAllJobs().find(j => j.id === jobId);
      const quote = {
        id: 'qt-' + Date.now(),
        jobId,
        jobTitle: job ? job.title : 'Open Job',
        proName: document.getElementById('quote-pro-name').value.trim(),
        amount: Number(document.getElementById('quote-amount').value),
        eta: document.getElementById('quote-eta').value,
        note: document.getElementById('quote-note').value.trim()
      };
      state.quotes.unshift(quote);
      state.quoteCounts[jobId] = (state.quoteCounts[jobId] || 0) + 1;
      saveState();
      updateActivityCounts();
      renderJobs();
      e.target.reset();
      closeModal('quote-modal');
      showToast(`Quote of ${naira(quote.amount)} sent to hirer!`);
    });

    // Join as a Pro Form Submission
    document.getElementById('join-pro-form').addEventListener('submit', e => {
      e.preventDefault();
      const colors = ['#021A56', '#0A3B99', '#0D4FC4', '#072A75', '#1652B8'];
      const newPro = {
        id: 'pro-' + Date.now(),
        name: document.getElementById('pro-full-name').value.trim(),
        trade: document.getElementById('pro-trade-select').value,
        city: document.getElementById('pro-city-select').value,
        area: document.getElementById('pro-area-input').value.trim(),
        rate: Number(document.getElementById('pro-rate-input').value),
        yearsExp: Number(document.getElementById('pro-exp-input').value),
        bio: document.getElementById('pro-bio-input').value.trim(),
        rating: 5.0,
        reviewsCount: 0,
        jobsDone: 0,
        responseTime: '20 min',
        availableToday: true,
        featured: true,
        isCustom: true,
        monoBg: colors[state.customPros.length % colors.length],
        checks: ['Phone Verified', 'Profile Live', 'ID Review Pending'],
        reviews: []
      };
      state.customPros.unshift(newPro);
      saveState();
      resetFilters();
      showAllPros = true;
      renderPros();
      e.target.reset();
      closeModal('join-pro-modal');
      showToast(`Welcome, ${newPro.name}! Your profile is now live.`);
      document.getElementById('find-pros').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Footer filter shortcuts
    document.querySelectorAll('[data-footer-trade]').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.trade = btn.getAttribute('data-footer-trade');
        filters.city = '';
        filters.search = '';
        document.getElementById('filter-trade').value = filters.trade;
        document.getElementById('filter-city').value = '';
        showAllPros = true;
        renderTrades();
        renderPros();
        document.getElementById('find-pros').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    document.querySelectorAll('[data-footer-city]').forEach(btn => {
      btn.addEventListener('click', () => {
        filters.city = btn.getAttribute('data-footer-city');
        filters.trade = '';
        filters.search = '';
        document.getElementById('filter-city').value = filters.city;
        document.getElementById('filter-trade').value = '';
        showAllPros = true;
        renderTrades();
        renderPros();
        document.getElementById('find-pros').scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  // ========================================================================
  // Bottom Navigation Utilities: Home · Chats · Verify · Account
  // ========================================================================
  function setActiveBottomTab(tabName) {
    document.querySelectorAll('[data-bottom-tab]').forEach(btn => {
      const isMatch = btn.getAttribute('data-bottom-tab') === tabName;
      btn.classList.toggle('active', isMatch);
      if (isMatch) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });
  }

  function closeAllAppModals() {
    ['chats-modal', 'verify-modal', 'account-modal'].forEach(id => {
      document.getElementById(id)?.classList.remove('open');
    });
    if (!document.querySelector('.modal-backdrop.open, .drawer-backdrop.open')) {
      document.body.classList.remove('modal-open');
    }
  }

  function getVerificationProgress() {
    const v = state.verification;
    const steps = [v.phone, v.nin, v.address].filter(Boolean).length;
    return { done: steps, total: 3, pct: Math.round((steps / 3) * 100), isFull: steps === 3 };
  }

  function updateBottomNavBadges() {
    const unread = state.chats.reduce((sum, c) => sum + (c.unread || 0), 0);
    const badge = document.getElementById('bnav-chats-badge');
    if (badge) {
      badge.textContent = unread;
      badge.hidden = unread === 0;
    }
    const verDot = document.getElementById('bnav-verify-dot');
    if (verDot) {
      verDot.hidden = getVerificationProgress().isFull;
    }
  }

  // ---- Chats Logic ----
  function nowTimeLabel() {
    return new Date().toLocaleTimeString('en-NG', { hour: 'numeric', minute: '2-digit' });
  }

  function openChatsModal(preselectId) {
    closeAllAppModals();
    closeActivityDrawer();
    if (preselectId) activeChatId = preselectId;
    if (!activeChatId && state.chats.length) activeChatId = state.chats[0].id;
    renderChats();
    openModal('chats-modal');
    setActiveBottomTab('chats');
  }

  function openChatWithPro(pro) {
    let existing = state.chats.find(c => c.proId === pro.id);
    if (!existing) {
      existing = {
        id: 'chat-' + pro.id,
        proId: pro.id,
        name: pro.name,
        trade: pro.trade,
        photo: pro.photo || '',
        unread: 0,
        messages: [
          { from: 'in', text: `Hi! I'm ${pro.name}, verified ${pro.trade} in ${pro.area}, ${pro.city}. How can I help you today?`, time: nowTimeLabel() }
        ]
      };
      state.chats.unshift(existing);
      saveState();
    }
    activeChatId = existing.id;
    document.getElementById('chats-shell')?.classList.add('thread-open');
    openChatsModal(existing.id);
  }

  function renderChats() {
    const q = (document.getElementById('chat-search-input')?.value || '').trim().toLowerCase();
    const listEl = document.getElementById('chats-list');
    const headEl = document.getElementById('chats-thread-head');
    const msgEl = document.getElementById('chats-messages');
    const shell = document.getElementById('chats-shell');

    const filtered = state.chats.filter(c => {
      if (!q) return true;
      return `${c.name} ${c.trade} ${(c.messages[c.messages.length - 1]?.text || '')}`.toLowerCase().includes(q);
    });

    listEl.innerHTML = filtered.length
      ? filtered.map(c => {
          const last = c.messages[c.messages.length - 1];
          const avatar = c.photo
            ? `<img src="${escapeHtml(c.photo)}" alt="${escapeHtml(c.name)}" />`
            : escapeHtml(getInitials(c.name));
          return `
            <button type="button" class="chat-item ${c.id === activeChatId ? 'active' : ''}" data-chat-id="${escapeHtml(c.id)}">
              <span class="chat-avatar">${avatar}</span>
              <span class="chat-item-body">
                <span class="chat-item-top">
                  <strong>${escapeHtml(c.name)}</strong>
                  <span class="chat-item-time">${escapeHtml(last?.time || '')}</span>
                </span>
                <span class="chat-item-trade" style="display:block;">${escapeHtml(c.trade)}</span>
                <span class="chat-item-preview" style="display:block;">${escapeHtml(last?.text || 'No messages yet')}</span>
              </span>
              ${c.unread > 0 ? `<span class="chat-unread-pill">${c.unread}</span>` : ''}
            </button>
          `;
        }).join('')
      : `<div style="padding:24px 12px; text-align:center; font-size:13px; color:var(--ink-muted);">No matching conversations.</div>`;

    listEl.querySelectorAll('[data-chat-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        activeChatId = btn.getAttribute('data-chat-id');
        const chat = state.chats.find(x => x.id === activeChatId);
        if (chat && chat.unread) {
          chat.unread = 0;
          saveState();
          updateBottomNavBadges();
        }
        shell.classList.add('thread-open');
        renderChats();
      });
    });

    const active = state.chats.find(c => c.id === activeChatId) || state.chats[0];
    if (!active) {
      headEl.innerHTML = `<div class="chats-thread-user"><strong>No conversation selected</strong></div>`;
      msgEl.innerHTML = '';
      return;
    }

    if (active.unread > 0 && document.getElementById('chats-modal').classList.contains('open')) {
      active.unread = 0;
      saveState();
      updateBottomNavBadges();
    }

    const headAvatar = active.photo
      ? `<img src="${escapeHtml(active.photo)}" alt="${escapeHtml(active.name)}" />`
      : escapeHtml(getInitials(active.name));

    headEl.innerHTML = `
      <div class="chats-thread-user">
        <button type="button" class="chat-back-btn" id="chat-back-btn">Back</button>
        <span class="chat-avatar" style="width:36px; height:36px; font-size:13px;">${headAvatar}</span>
        <div>
          <strong>${escapeHtml(active.name)}</strong>
          <span>${escapeHtml(active.trade)} · Typically replies quickly</span>
        </div>
      </div>
      <button type="button" class="btn btn-outline btn-sm" id="chat-book-pro-btn">Book Pro</button>
    `;

    document.getElementById('chat-back-btn')?.addEventListener('click', () => {
      shell.classList.remove('thread-open');
    });
    document.getElementById('chat-book-pro-btn')?.addEventListener('click', () => {
      closeModal('chats-modal');
      setActiveBottomTab('home');
      openProfileModal(active.proId, true);
    });

    msgEl.innerHTML = active.messages.map(m => `
      <div class="msg-bubble ${m.from === 'out' ? 'outgoing' : 'incoming'}">
        ${escapeHtml(m.text)}
        <span class="msg-meta">${escapeHtml(m.time)}</span>
      </div>
    `).join('');
    msgEl.scrollTop = msgEl.scrollHeight;
  }

  function sendChatMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    const chat = state.chats.find(c => c.id === activeChatId);
    if (!chat) return;
    chat.messages.push({ from: 'out', text: clean, time: nowTimeLabel() });
    saveState();
    renderChats();

    const lower = clean.toLowerCase();
    let reply = `Thanks for reaching out! I've noted that and can confirm details right away. Would you like to lock in a slot with GetLabour Escrow?`;
    if (lower.includes('available')) {
      reply = `Yes, I have an open window later today. Share your street/estate and I can confirm arrival time.`;
    } else if (lower.includes('quote') || lower.includes('price')) {
      const pro = getAllPros().find(p => p.id === chat.proId);
      reply = `My call-out starts at ${naira(pro ? pro.rate : 15000)} for inspection, and I'll confirm final labour before any work begins.`;
    } else if (lower.includes('book') || lower.includes('escrow')) {
      reply = `Great! Click "Book Pro" above to select your time window and complete your escrow-protected request.`;
    }

    const replyChatId = chat.id;
    setTimeout(() => {
      const target = state.chats.find(c => c.id === replyChatId);
      if (!target) return;
      target.messages.push({ from: 'in', text: reply, time: nowTimeLabel() });
      const chatsOpen = document.getElementById('chats-modal').classList.contains('open');
      if (!chatsOpen || activeChatId !== replyChatId) {
        target.unread = (target.unread || 0) + 1;
      }
      saveState();
      updateBottomNavBadges();
      if (chatsOpen) renderChats();
    }, 900);
  }

  // ---- Verify Center Logic ----
  function openVerifyModal(tab, prefillBadge) {
    closeAllAppModals();
    closeActivityDrawer();
    currentVerifyTab = tab || currentVerifyTab;
    document.querySelectorAll('[data-verify-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-verify-tab') === currentVerifyTab);
    });
    if (prefillBadge) {
      lastLookupResult = findProByBadge(prefillBadge);
    }
    renderVerifyBody(prefillBadge || '');
    openModal('verify-modal');
    setActiveBottomTab('verify');
  }

  function findProByBadge(raw) {
    const query = String(raw || '').trim().toUpperCase();
    if (!query) return null;
    const match = getAllPros().find(p => getProBadgeId(p).toUpperCase() === query);
    return match ? { found: true, query, pro: match } : { found: false, query };
  }

  function renderVerifyBody(prefillCode) {
    const body = document.getElementById('verify-modal-body');
    const prog = getVerificationProgress();

    if (currentVerifyTab === 'my-kyc') {
      const v = state.verification;
      body.innerHTML = `
        <div class="verify-progress-card">
          <div class="verify-progress-head">
            <strong>${prog.isFull ? 'Account Fully Verified' : 'Complete Your Verification'}</strong>
            <span>${prog.done} of ${prog.total} steps · ${prog.pct}%</span>
          </div>
          <div class="verify-bar-track">
            <div class="verify-bar-fill" style="width:${prog.pct}%;"></div>
          </div>
          <p style="font-size:13px; color:#B8CAEB; margin-top:10px;">
            Verified accounts unlock faster bookings, instant artisan replies, and priority escrow dispute support. (Saved locally in this demo.)
          </p>
        </div>

        <div class="verify-steps">
          <div class="verify-step-card ${v.phone ? 'done' : ''}">
            <div class="verify-step-top">
              <div>
                <h4>1. Phone Number Verification</h4>
                <p>${v.phone ? `Confirmed: ${escapeHtml(state.account.phone)}` : 'Verify your Nigerian mobile number via OTP.'}</p>
              </div>
              <span class="status-pill ${v.phone ? 'status-confirmed' : 'status-open'}">${v.phone ? 'Verified' : 'Pending'}</span>
            </div>
            ${!v.phone ? `
              <div class="verify-inline-form">
                <input type="tel" id="kyc-phone-input" class="input" value="${escapeHtml(state.account.phone)}" placeholder="0803 000 0000" />
                <button type="button" class="btn btn-primary btn-sm" id="kyc-phone-btn">Confirm OTP</button>
              </div>
            ` : ''}
          </div>

          <div class="verify-step-card ${v.nin ? 'done' : ''}">
            <div class="verify-step-top">
              <div>
                <h4>2. NIN / Government ID Check</h4>
                <p>${v.nin ? `Verified NIN ending in ${escapeHtml(v.ninMasked)}` : 'Enter any 11-digit NIN format to complete demo ID verification.'}</p>
              </div>
              <span class="status-pill ${v.nin ? 'status-confirmed' : 'status-open'}">${v.nin ? 'Verified' : 'Required'}</span>
            </div>
            ${!v.nin ? `
              <form class="verify-inline-form" id="kyc-nin-form">
                <input type="text" id="kyc-nin-input" class="input tabular" maxlength="11" inputmode="numeric" placeholder="Enter 11-digit NIN (e.g. 12345678901)" required />
                <button type="submit" class="btn btn-primary btn-sm">Verify NIN</button>
              </form>
            ` : ''}
          </div>

          <div class="verify-step-card ${v.address ? 'done' : ''}">
            <div class="verify-step-top">
              <div>
                <h4>3. Address &amp; Guarantor Confirmation</h4>
                <p>${v.address ? `Saved area: ${escapeHtml(v.addressText)}` : 'Confirm your primary estate or neighborhood for trusted matching.'}</p>
              </div>
              <span class="status-pill ${v.address ? 'status-confirmed' : 'status-open'}">${v.address ? 'Verified' : 'Pending'}</span>
            </div>
            ${!v.address ? `
              <form class="verify-inline-form" id="kyc-address-form">
                <input type="text" id="kyc-address-input" class="input" placeholder="e.g., Admiralty Way, Lekki Phase 1, Lagos" required />
                <button type="submit" class="btn btn-primary btn-sm">Save &amp; Verify</button>
              </form>
            ` : ''}
          </div>
        </div>
      `;

      document.getElementById('kyc-phone-btn')?.addEventListener('click', () => {
        const val = document.getElementById('kyc-phone-input').value.trim();
        if (val) state.account.phone = val;
        state.verification.phone = true;
        saveState();
        updateBottomNavBadges();
        renderVerifyBody();
        showToast('Phone number verified!');
      });

      document.getElementById('kyc-nin-form')?.addEventListener('submit', e => {
        e.preventDefault();
        const digits = document.getElementById('kyc-nin-input').value.replace(/\D/g, '');
        if (digits.length !== 11) {
          showToast('Please enter exactly 11 digits for NIN format.');
          return;
        }
        state.verification.nin = true;
        state.verification.ninMasked = '•••••••' + digits.slice(-4);
        saveState();
        updateBottomNavBadges();
        renderVerifyBody();
        showToast('NIN verified! Your trust badge is updated.');
      });

      document.getElementById('kyc-address-form')?.addEventListener('submit', e => {
        e.preventDefault();
        const addr = document.getElementById('kyc-address-input').value.trim();
        if (!addr) return;
        state.verification.address = true;
        state.verification.addressText = addr;
        saveState();
        updateBottomNavBadges();
        renderVerifyBody();
        showToast('Address confirmed! You are now fully verified.');
      });
    } else {
      const sampleCode = prefillCode || (lastLookupResult?.query || 'GL-V-1042');
      let resultHtml = '';
      if (lastLookupResult) {
        if (lastLookupResult.found) {
          const p = lastLookupResult.pro;
          resultHtml = `
            <div class="verify-result-card">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
                <div>
                  <span class="ver-badge" style="background:#FFFFFF; margin-bottom:8px;">${ICONS.shield} Authentic GetLabour Pro</span>
                  <h4 style="font-size:19px;">${escapeHtml(p.name)}</h4>
                  <p style="font-size:13.5px; color:var(--ink-body); margin-top:2px;">${escapeHtml(p.trade)} · ${escapeHtml(p.area)}, ${escapeHtml(p.city)}</p>
                  <p style="font-size:12.5px; color:var(--ink-muted); margin-top:6px;">Badge ID: <strong>${escapeHtml(getProBadgeId(p))}</strong> · ${p.jobsDone} completed jobs · Rating ${Number(p.rating).toFixed(1)}</p>
                </div>
                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                  <button type="button" class="btn btn-outline btn-sm" id="lookup-msg-btn">Message</button>
                  <button type="button" class="btn btn-primary btn-sm" id="lookup-view-btn">View Profile</button>
                </div>
              </div>
              <div class="profile-badges" style="margin-top:12px;">
                ${(p.checks || ['NIN Verified', 'Phone Verified']).map(c => `<span class="ver-badge" style="background:#FFFFFF;">${ICONS.check} ${escapeHtml(c)}</span>`).join('')}
              </div>
            </div>
          `;
        } else {
          resultHtml = `
            <div class="verify-result-card not-found">
              <h4>No match found for "${escapeHtml(lastLookupResult.query)}"</h4>
              <p style="font-size:13.5px; color:var(--ink-muted); margin-top:4px;">Double-check the badge ID or select one of the verified sample IDs above. Never pay off-platform without verifying.</p>
            </div>
          `;
        }
      }

      body.innerHTML = `
        <p style="font-size:14px; color:var(--ink-muted); margin-bottom:14px;">
          Before letting an artisan into your home or office, confirm their GetLabour Badge ID here.
        </p>
        <form id="badge-lookup-form" class="verify-inline-form" style="margin-top:0;">
          <label for="badge-lookup-input" class="sr-only">Artisan Badge ID</label>
          <input type="text" id="badge-lookup-input" class="input" value="${escapeHtml(sampleCode)}" placeholder="e.g., GL-V-1042" required />
          <button type="submit" class="btn btn-primary">Verify Badge</button>
        </form>
        <div class="hero-tags" style="margin-top:12px;">
          <span>Try:</span>
          <button type="button" class="hero-tag-btn" data-sample-badge="GL-V-1042">GL-V-1042 (Tunde)</button>
          <button type="button" class="hero-tag-btn" data-sample-badge="GL-V-1089">GL-V-1089 (Amina)</button>
          <button type="button" class="hero-tag-btn" data-sample-badge="GL-V-1055">GL-V-1055 (Chukwudi)</button>
        </div>
        ${resultHtml}
      `;

      document.getElementById('badge-lookup-form').addEventListener('submit', e => {
        e.preventDefault();
        const code = document.getElementById('badge-lookup-input').value;
        lastLookupResult = findProByBadge(code);
        renderVerifyBody(code);
      });
      body.querySelectorAll('[data-sample-badge]').forEach(btn => {
        btn.addEventListener('click', () => {
          const code = btn.getAttribute('data-sample-badge');
          lastLookupResult = findProByBadge(code);
          renderVerifyBody(code);
        });
      });
      document.getElementById('lookup-view-btn')?.addEventListener('click', () => {
        const p = lastLookupResult?.pro;
        if (!p) return;
        closeModal('verify-modal');
        setActiveBottomTab('home');
        openProfileModal(p.id, false);
      });
      document.getElementById('lookup-msg-btn')?.addEventListener('click', () => {
        const p = lastLookupResult?.pro;
        if (!p) return;
        closeModal('verify-modal');
        openChatWithPro(p);
      });
    }
  }

  // ---- Account Hub Logic ----
  function openAccountModal() {
    closeAllAppModals();
    closeActivityDrawer();
    renderAccountBody();
    openModal('account-modal');
    setActiveBottomTab('account');
  }

  function renderAccountBody() {
    const body = document.getElementById('account-modal-body');
    const a = state.account;
    const prog = getVerificationProgress();
    const unread = state.chats.reduce((s, c) => s + (c.unread || 0), 0);

    body.innerHTML = `
      <div class="account-hero">
        <div class="account-id">
          <div class="account-avatar">${escapeHtml(getInitials(a.name))}</div>
          <div>
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
              <strong style="font-family:var(--font-display); font-size:19px; color:var(--ink-primary);">${escapeHtml(a.name)}</strong>
              <span class="ver-badge">${ICONS.shield} ${prog.isFull ? 'Verified' : `${prog.done}/3 Verified`}</span>
            </div>
            <span style="font-size:13px; color:var(--ink-muted);">${escapeHtml(a.role)} · ${escapeHtml(a.city)} · ${escapeHtml(a.phone)}</span>
          </div>
        </div>
        <div class="role-tabs" role="tablist" aria-label="Account role">
          <button type="button" class="role-tab ${a.role === 'Hirer' ? 'active' : ''}" data-acct-role="Hirer">Hirer</button>
          <button type="button" class="role-tab ${a.role === 'Artisan Pro' ? 'active' : ''}" data-acct-role="Artisan Pro">Artisan Pro</button>
        </div>
      </div>

      <div class="account-stats-grid">
        <button type="button" class="account-stat-btn" id="acct-go-bookings">
          <strong>${state.bookings.length}</strong>
          <span>Bookings</span>
        </button>
        <button type="button" class="account-stat-btn" id="acct-go-jobs">
          <strong>${state.customJobs.length}</strong>
          <span>Posted Jobs</span>
        </button>
        <button type="button" class="account-stat-btn" id="acct-go-quotes">
          <strong>${state.quotes.length}</strong>
          <span>Sent Quotes</span>
        </button>
        <button type="button" class="account-stat-btn" id="acct-go-chats">
          <strong>${unread}</strong>
          <span>Unread Chats</span>
        </button>
      </div>

      <div class="modal-section-title" style="margin-top:0;">Profile details</div>
      <form id="account-profile-form" class="form-grid">
        <div class="form-group">
          <label for="acct-name">Full name</label>
          <input type="text" id="acct-name" class="input" value="${escapeHtml(a.name)}" required />
        </div>
        <div class="form-group">
          <label for="acct-phone">Phone number</label>
          <input type="tel" id="acct-phone" class="input" value="${escapeHtml(a.phone)}" required />
        </div>
        <div class="form-group">
          <label for="acct-email">Email</label>
          <input type="email" id="acct-email" class="input" value="${escapeHtml(a.email)}" required />
        </div>
        <div class="form-group">
          <label for="acct-city">Default city</label>
          <select id="acct-city" class="select">
            ${['Lagos', 'Abuja', 'Port Harcourt', 'Ibadan', 'Kano', 'Enugu', 'Benin City'].map(c => `<option value="${c}" ${a.city === c ? 'selected' : ''}>${c}</option>`).join('')}
          </select>
        </div>
        <div class="form-group full">
          <button type="submit" class="btn btn-primary btn-sm" style="justify-self:start;">Save Profile</button>
        </div>
      </form>

      <div class="modal-section-title">Notifications</div>
      <div class="pref-list">
        <div class="pref-row">
          <div>
            <strong>Job board alerts</strong>
            <span>Get notified when matching jobs are posted in ${escapeHtml(a.city)}.</span>
          </div>
          <button type="button" class="switch-btn ${a.prefs.jobAlerts ? 'on' : ''}" data-pref-key="jobAlerts" aria-label="Toggle job board alerts" aria-pressed="${a.prefs.jobAlerts}"></button>
        </div>
        <div class="pref-row">
          <div>
            <strong>Direct chat messages</strong>
            <span>Instant alerts for replies from verified pros and hirers.</span>
          </div>
          <button type="button" class="switch-btn ${a.prefs.chatNotifs ? 'on' : ''}" data-pref-key="chatNotifs" aria-label="Toggle direct chat notifications" aria-pressed="${a.prefs.chatNotifs}"></button>
        </div>
        <div class="pref-row">
          <div>
            <strong>Escrow &amp; payout updates</strong>
            <span>Receipts and status updates when jobs move to completed.</span>
          </div>
          <button type="button" class="switch-btn ${a.prefs.escrowUpdates ? 'on' : ''}" data-pref-key="escrowUpdates" aria-label="Toggle escrow notifications" aria-pressed="${a.prefs.escrowUpdates}"></button>
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:space-between; margin-top:22px; padding-top:16px; border-top:1px solid var(--border-light);">
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" class="btn btn-outline btn-sm" id="acct-open-verify">Manage Verification</button>
          <button type="button" class="btn btn-outline btn-sm" id="acct-join-pro">Join as a Pro</button>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" id="acct-reset-demo" style="color:var(--ink-muted);">Reset Demo Data</button>
      </div>
    `;

    body.querySelectorAll('[data-acct-role]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.account.role = btn.getAttribute('data-acct-role');
        saveState();
        renderAccountBody();
        showToast(`Switched account role to ${state.account.role}.`);
      });
    });

    document.getElementById('acct-go-bookings').addEventListener('click', () => {
      closeModal('account-modal'); setActiveBottomTab('home'); openActivityDrawer('bookings');
    });
    document.getElementById('acct-go-jobs').addEventListener('click', () => {
      closeModal('account-modal'); setActiveBottomTab('home'); openActivityDrawer('jobs');
    });
    document.getElementById('acct-go-quotes').addEventListener('click', () => {
      closeModal('account-modal'); setActiveBottomTab('home'); openActivityDrawer('quotes');
    });
    document.getElementById('acct-go-chats').addEventListener('click', () => {
      openChatsModal();
    });

    document.getElementById('account-profile-form').addEventListener('submit', e => {
      e.preventDefault();
      state.account.name = document.getElementById('acct-name').value.trim();
      state.account.phone = document.getElementById('acct-phone').value.trim();
      state.account.email = document.getElementById('acct-email').value.trim();
      state.account.city = document.getElementById('acct-city').value;
      saveState();
      renderAccountBody();
      showToast('Account profile saved!');
    });

    body.querySelectorAll('[data-pref-key]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-pref-key');
        state.account.prefs[key] = !state.account.prefs[key];
        saveState();
        btn.classList.toggle('on', state.account.prefs[key]);
        btn.setAttribute('aria-pressed', String(state.account.prefs[key]));
      });
    });

    document.getElementById('acct-open-verify').addEventListener('click', () => openVerifyModal('my-kyc'));
    document.getElementById('acct-join-pro').addEventListener('click', () => {
      closeModal('account-modal'); setActiveBottomTab('home'); openModal('join-pro-modal');
    });
    document.getElementById('acct-reset-demo').addEventListener('click', () => {
      localStorage.removeItem(STORAGE_KEY);
      state = loadState();
      activeChatId = state.chats[0]?.id || null;
      lastLookupResult = null;
      renderPros();
      renderJobs();
      updateActivityCounts();
      updateBottomNavBadges();
      renderAccountBody();
      showToast('Demo data reset to defaults.');
    });
  }

  function initBottomNav() {
    document.querySelectorAll('[data-bottom-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tab = btn.getAttribute('data-bottom-tab');
        if (tab === 'home') {
          closeAllAppModals();
          closeActivityDrawer();
          setActiveBottomTab('home');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else if (tab === 'chats') {
          openChatsModal();
        } else if (tab === 'verify') {
          openVerifyModal(currentVerifyTab);
        } else if (tab === 'account') {
          openAccountModal();
        }
      });
    });

    // Sync active tab back to Home when closing Chats / Verify / Account modals
    ['chats-modal', 'verify-modal', 'account-modal'].forEach(id => {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('click', e => {
        if (e.target === el) setActiveBottomTab('home');
      });
      el.querySelectorAll(`[data-close-modal="${id}"]`).forEach(btn => {
        btn.addEventListener('click', () => setActiveBottomTab('home'));
      });
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') setActiveBottomTab('home');
    });

    // Chat composer, search & quick replies
    document.getElementById('chat-search-input')?.addEventListener('input', renderChats);
    document.getElementById('chat-send-form')?.addEventListener('submit', e => {
      e.preventDefault();
      const input = document.getElementById('chat-message-input');
      sendChatMessage(input.value);
      input.value = '';
    });
    document.querySelectorAll('[data-quick-reply]').forEach(chip => {
      chip.addEventListener('click', () => sendChatMessage(chip.getAttribute('data-quick-reply')));
    });

    // Verify modal tabs
    document.querySelectorAll('[data-verify-tab]').forEach(tab => {
      tab.addEventListener('click', () => {
        currentVerifyTab = tab.getAttribute('data-verify-tab');
        document.querySelectorAll('[data-verify-tab]').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderVerifyBody();
      });
    });
  }

  // ---- Bootstrap ----
  function init() {
    populateTradeSelects();
    renderTrades();
    renderPros();
    renderJobs();
    renderHowItWorks('hirer');
    updateEstimator();
    updateActivityCounts();
    updateBottomNavBadges();
    initEvents();
    initBottomNav();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
