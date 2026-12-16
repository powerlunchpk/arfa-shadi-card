(() => {
  'use strict';

  const ASSET_BASE =
    typeof window !== 'undefined' && typeof window.__APP_BASE__ === 'string' && window.__APP_BASE__
      ? window.__APP_BASE__
      : '/';
  const assetUrl = (relPath) => `${ASSET_BASE}${relPath.replace(/^\/+/, '')}`;

  const ASSETS = {
    night: assetUrl('assets/royal-sapphire-arch.webp'),
    silk: assetUrl('assets/royal-sapphire-silk.webp'),
    nightSoft: assetUrl('assets/royal-sapphire-arch.webp'),
    duaBg: assetUrl('assets/royal-sapphire-arch.webp'),
    highArtDoors: assetUrl('assets/royal-sapphire-arch.webp'),
    countdownLanterns: assetUrl('assets/royal-divider.svg'),
    hanging: assetUrl('assets/royal-lantern-ornament.svg'),
    divider: assetUrl('assets/royal-divider.svg'),
    medMehndi: assetUrl('assets/med-mehndi.svg'),
    medNikah: assetUrl('assets/med-baraat.svg'),
    medWalima: assetUrl('assets/med-walima.svg'),
    mockup: assetUrl('assets/iphone-mockup.webp'),
    audio: assetUrl('assets/track.mp3')
  };

  const MEHNDI_GALLERY_PHOTOS = [
    {
      src: assetUrl('assets/mehndi-moment-1.webp'),
      alt: 'Bridal hands adorned with Mehndi henna, bangles, and marigold flowers',
      caption: 'Rasm-e-Heena, glass bangles & marigold blooms',
      pos: 'center center'
    },
    {
      src: assetUrl('assets/mehndi-moment-2.webp'),
      alt: 'Family gathered around a traditional dholak at the Mehndi celebration',
      caption: 'Dholki beats, folk songs & festive laughter',
      pos: 'center center'
    },
    {
      src: assetUrl('assets/mehndi-moment-3.webp'),
      alt: 'Festive celebration attire at the Mehndi ceremony',
      caption: 'Festive celebrations of the Mehndi evening',
      pos: 'center 18%'
    }
  ];

  const BARAAT_GALLERY_PHOTOS = [
    {
      src: assetUrl('assets/baraat-moment-1.webp'),
      alt: 'Royal crimson velvet aisle with red roses and crystal chandeliers',
      caption: 'Grand crimson aisle & crystal chandeliers',
      pos: 'center center'
    },
    {
      src: assetUrl('assets/baraat-moment-2.webp'),
      alt: 'Groom in ivory embroidered sherwani and bride in crimson bridal lehenga',
      caption: 'Ivory sherwani, crimson bridal grace & timeless vows',
      pos: 'center 25%'
    },
    {
      src: assetUrl('assets/couple3.webp'),
      alt: 'Gold embroidery on bridal dupatta',
      caption: 'Heirloom threads & timeless grace',
      pos: 'center center'
    }
  ];

  const WALIMA_GALLERY_PHOTOS = [
    {
      src: assetUrl('assets/walima-moment-1.webp'),
      alt: 'Couple holding hands in matching powder-blue embroidered Walima attire',
      caption: 'Hand in hand in serene ice-blue elegance',
      pos: 'center center'
    },
    {
      src: assetUrl('assets/walima-moment-2.webp'),
      alt: 'Illuminated white and ice-blue floral Walima reception stage',
      caption: 'A luminous floral stage under soft Walima lights',
      pos: 'center 42%'
    },
    {
      src: assetUrl('assets/walima-moment-3.webp'),
      alt: 'Flowing ice-blue embroidered Walima bridal gown beside midnight navy suit',
      caption: 'Pastel grace & midnight-navy timeless poise',
      pos: 'center center'
    }
  ];

  const getGalleryPhotosForTheme = (themeKey) => {
    if (themeKey === 'mehndi') return MEHNDI_GALLERY_PHOTOS;
    if (themeKey === 'baraat') return BARAAT_GALLERY_PHOTOS;
    return WALIMA_GALLERY_PHOTOS;
  };

  const DEFERRED_IMAGES = [
    ASSETS.countdownLanterns,
    ASSETS.divider,
    ASSETS.hanging,
    ASSETS.medNikah,
    ASSETS.medWalima,
    ...MEHNDI_GALLERY_PHOTOS.map((p) => p.src),
    ...BARAAT_GALLERY_PHOTOS.map((p) => p.src),
    ...WALIMA_GALLERY_PHOTOS.map((p) => p.src),
    ASSETS.duaBg,
    ASSETS.nightSoft
  ];

  const isDesktopViewport = () =>
    typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(min-width: 760px)').matches;

  const prefetchedSet = new Set();
  function prefetchImage(url, highPriority = false) {
    if (!url || prefetchedSet.has(url)) return;
    prefetchedSet.add(url);
    const img = new Image();
    img.decoding = 'async';
    if (highPriority) {
      try {
        img.fetchPriority = 'high';
      } catch {}
    }
    img.src = url;
  }

  const CANVAS_THEME_PALETTES = {
    mehndi: {
      embers: ['#FFF5C2', '#F7C954', '#F2A93B', '#56D89E'],
      petals: [
        { fill: '#F5AA36', edge: '#FFD882' },
        { fill: '#EB8420', edge: '#F7C25D' },
        { fill: '#FFF5DC', edge: '#F0DCB0' }
      ]
    },
    baraat: {
      embers: ['#FFF7DC', '#F5D682', '#E8B24D', '#F08C98'],
      petals: [
        { fill: '#D9485B', edge: '#F4A8B0' },
        { fill: '#F4A8B0', edge: '#FFF3DB' },
        { fill: '#F2C972', edge: '#FFF7DC' }
      ]
    },
    walima: {
      embers: ['#FFFFFF', '#F7E7BE', '#C9E1FF', '#DFC17C'],
      petals: [
        { fill: '#FFF7E6', edge: '#E8D5AD' },
        { fill: '#D8E8FF', edge: '#FFFFFF' },
        { fill: '#F3DFBA', edge: '#FFF7E6' }
      ]
    },
    royal: {
      embers: ['#FFFFFF', '#F7E7BE', '#B8D4FF', '#E2BC68'],
      petals: [
        { fill: '#F7E7C4', edge: '#FFFFFF' },
        { fill: '#C8DCFF', edge: '#F4F8FF' },
        { fill: '#E8C26E', edge: '#FFF6DC' }
      ]
    }
  };

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let deferredWarmupStarted = false;
  function runIdleDeferredPrefetch() {
    if (deferredWarmupStarted) return;
    deferredWarmupStarted = true;
    const queue = DEFERRED_IMAGES.slice();
    const pump = () => {
      let n = 2;
      while (n-- > 0 && queue.length) {
        prefetchImage(queue.shift(), false);
      }
      if (queue.length) {
        if (typeof window.requestIdleCallback === 'function') {
          window.requestIdleCallback(pump, { timeout: 1600 });
        } else {
          setTimeout(pump, 260);
        }
      }
    };
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(pump, { timeout: 1400 });
    } else {
      setTimeout(pump, 350);
    }
  }

  const TORN_PATH_A =
    'M-5,45 L-5,16 L18,8 L35,14 L45,12 L58,20 L78,11 L98,17 L122,16 L142,12 L165,10 L185,15 L208,12 L235,18 L268,14 L295,8 L320,15 L348,12 L380,20 L410,14 L440,10 L465,15 L492,17 L518,11 L535,11 L560,16 L588,10 L618,10 L635,13 L660,12 L688,16 L712,11 L735,13 L758,17 L785,12 L812,8 L838,14 L865,11 L888,15 L915,18 L942,10 L975,14 L1005,11 L1005,45 L-5,45 Z';

  const TORN_PATH_B =
    'M-5,45 L-5,12 L28,17 L55,9 L82,14 L108,19 L132,12 L160,8 L190,14 L218,17 L248,11 L275,11 L305,16 L335,9 L368,14 L395,19 L425,12 L458,8 L488,15 L515,11 L545,16 L575,10 L605,10 L635,15 L662,11 L690,18 L718,13 L748,8 L775,14 L805,11 L835,17 L865,10 L895,14 L925,19 L955,11 L980,8 L1005,13 L1005,45 L-5,45 Z';

  const FLIP_MONTHS = [
    {
      monthYear: 'SEPTEMBER 2026',
      footer: 'AUTUMN 2026',
      slots: [
        null, 1, 2, 3, 4, 5, 6,
        7, 8, 9, 10, 11, 12, 13,
        14, 15, 16, 17, 18, 19, 20,
        21, 22, 23, 24, 25, 26, 27,
        28, 29, 30
      ]
    },
    {
      monthYear: 'OCTOBER 2026',
      footer: 'OCTOBER 2026',
      slots: [
        null, null, null, 1, 2, 3, 4,
        5, 6, 7, 8, 9, 10, 11,
        12, 13, 14, 15, 16, 17, 18,
        19, 20, 21, 22, 23, 24, 25,
        26, 27, 28, 29, 30, 31
      ]
    },
    {
      monthYear: 'NOVEMBER 2026',
      footer: 'NOVEMBER 2026',
      slots: [
        null, null, null, null, null, null, 1,
        2, 3, 4, 5, 6, 7, 8,
        9, 10, 11, 12, 13, 14, 15,
        16, 17, 18, 19, 20, 21, 22,
        23, 24, 25, 26, 27, 28, 29,
        30
      ]
    },
    {
      monthYear: 'DECEMBER 2026',
      footer: 'WINTER 2026',
      slots: [
        null, 1, 2, 3, 4, 5, 6,
        7, 8, 9, 10, 11, 12, 13,
        14, 15, 16, 17, 18, 19, 20,
        21, 22, 23, 24, 25, 26, 27,
        28, 29, 30, 31
      ]
    },
    {
      monthYear: 'JANUARY 2027',
      footer: 'JANUARY 2027',
      isTargetMonth: true,
      slots: [
        null, null, null, null, 1, 2, 3,
        4, 5, 6, 7, 8, 9, 10,
        11, 12, 13, 14, 15, 16, 17,
        18, 19, 20, 21, 22, 23, 24,
        25, 26, 27, 28, 29, 30, 31
      ]
    }
  ];

  const EVENT_CATALOG = {
    mehndi: {
      key: 'mehndi',
      themeKey: 'mehndi',
      label: 'Mehndi (30 Jan)',
      tabLabel: 'MEHNDI · 30 JAN',
      pillLabel: '30 JAN · MEHNDI',
      title: 'Mehndi Ceremony',
      eyebrow: 'SATURDAY · 30 JANUARY 2027',
      shortDate: 'SAT 30 JAN',
      heroDate: 'SATURDAY · 30 · JAN · 2027',
      bigDayDate: '30 JANUARY 2027',
      doorSub: 'MEHNDI CEREMONY · 30 JAN 2027',
      dayNum: 30,
      dayFooter: 'SATURDAY, THE THIRTIETH',
      countdownUntil: 'UNTIL MEHNDI · JANUARY 30, 2027',
      isoStart: '2027-01-30T18:00:00+05:00',
      timing: '6:00 PM – 9:00 PM',
      venueName: 'Crystal Marriage Hall',
      venueShort: 'Crystal Marriage Hall, Lahore',
      venueAddr: 'Naya Pul, Canal Rd, Tajpura, Lahore',
      mapUrl: 'https://maps.google.com/?q=Crystal+Marriage+Hall,+Naya+Pul,+Canal+Rd,+Tajpura,+Lahore',
      tagline: 'An evening of henna, music, and joyful Mehndi celebrations',
      dressNote: '',
      medallion: ASSETS.medMehndi,
      itinerary: [
        { time: '6:00 PM', title: 'Arrival of Guests', detail: 'Warm welcome with festive music and refreshments' },
        { time: '7:00 PM', title: 'Rasm-e-Heena', detail: 'Traditional Mehndi ceremony & heartfelt blessings' },
        { time: '8:00 PM', title: 'Dinner & Festivities', detail: 'Celebratory banquet with family and friends' }
      ],
      schedule: [
        { time: '6:00 PM', label: 'Arrival of Guests' },
        { time: '7:00 PM', label: 'Rasm-e-Heena' },
        { time: '8:00 PM', label: 'Dinner & Festivities' }
      ],
      calendarEvent: {
        summary: 'Mehndi Ceremony - H & J',
        description:
          'Mr & Mrs. Hafiz Tanveer Hussain invite you to the Mehndi Ceremony of their beloved Daughter weds Son of Mr & Mrs. Muhammad Javed at Crystal Marriage Hall, Lahore.\n\nDate: Saturday, 30 January 2027\nTiming: 6:00 PM – 9:00 PM\n\nVenue: Crystal Marriage Hall, Naya Pul, Canal Rd, Tajpura, Lahore',
        location: 'Crystal Marriage Hall, Naya Pul, Canal Rd, Tajpura, Lahore',
        filename: 'mehndi-ceremony.ics',
        uid: 'tanveer-hussain-mehndi-20270130',
        dtstart: '20270130T130000Z',
        dtend: '20270130T160000Z'
      }
    },
    baraat: {
      key: 'baraat',
      label: 'Baraat (31 Jan)',
      tabLabel: 'BARAAT · 31 JAN',
      pillLabel: '31 JAN · BARAAT',
      title: 'Baraat Ceremony',
      eyebrow: 'SUNDAY · 31 JANUARY 2027',
      shortDate: 'SUN 31 JAN',
      heroDate: 'SUNDAY · 31 · JAN · 2027',
      bigDayDate: '31 JANUARY 2027',
      doorSub: 'BARAAT CEREMONY · 31 JAN 2027',
      dayNum: 31,
      dayFooter: 'SUNDAY, THE THIRTY-FIRST',
      countdownUntil: 'UNTIL BARAAT · JANUARY 31, 2027',
      isoStart: '2027-01-31T18:00:00+05:00',
      timing: '6:00 PM – 9:00 PM',
      venueName: 'Rehmat Banquet Hall',
      venueShort: 'Rehmat Banquet Hall, Lahore',
      venueAddr: 'Service, 324 Grand Trunk Rd, Shalamar Town, Lahore',
      mapUrl: 'https://maps.google.com/?q=Rehmat+Banquet+Hall,+324+Grand+Trunk+Rd,+Shalamar+Town,+Lahore',
      tagline: 'The grand wedding evening of union, blessings & timeless joy',
      dressNote: '',
      medallion: ASSETS.medNikah,
      itinerary: [
        { time: '6:00 PM', title: 'Arrival of Baraat', detail: 'Grand royal welcome of the groom & family' },
        { time: '7:00 PM', title: 'Welcome & Blessings', detail: 'Heartfelt prayers & joyful celebrations' },
        { time: '8:00 PM', title: 'Dinner & Rukhsati', detail: 'Royal banquet followed by warm farewell' }
      ],
      schedule: [
        { time: '6:00 PM', label: 'Arrival of Baraat' },
        { time: '7:00 PM', label: 'Welcome & Blessings' },
        { time: '8:00 PM', label: 'Dinner & Rukhsati' }
      ],
      calendarEvent: {
        summary: 'Baraat Ceremony - H & J',
        description:
          'Mr & Mrs. Hafiz Tanveer Hussain invite you to the Baraat Ceremony of their beloved Daughter weds Son of Mr & Mrs. Muhammad Javed at Rehmat Banquet Hall, Lahore.\n\nDate: Sunday, 31 January 2027\nTiming: 6:00 PM – 9:00 PM\n\nVenue: Rehmat Banquet Hall, Service, 324 Grand Trunk Rd, Shalamar Town, Lahore',
        location: 'Rehmat Banquet Hall, Service, 324 Grand Trunk Rd, Shalamar Town, Lahore',
        filename: 'baraat-ceremony.ics',
        uid: 'tanveer-hussain-baraat-20270131',
        dtstart: '20270131T130000Z',
        dtend: '20270131T160000Z'
      }
    },
    walima: {
      key: 'walima',
      label: 'Walima (1 Feb)',
      tabLabel: 'WALIMA · 1 FEB',
      pillLabel: '1 FEB · WALIMA',
      title: 'Walima Reception',
      eyebrow: 'MONDAY · 1 FEBRUARY 2027',
      shortDate: 'MON 1 FEB',
      heroDate: 'MONDAY · 1 · FEB · 2027',
      bigDayDate: '1 FEBRUARY 2027',
      doorSub: 'WALIMA RECEPTION · 1 FEB 2027',
      dayNum: 1,
      dayFooter: 'MONDAY, THE FIRST',
      countdownUntil: 'UNTIL WALIMA · FEBRUARY 1, 2027',
      isoStart: '2027-02-01T18:00:00+05:00',
      timing: '6:00 PM – 9:00 PM',
      venueName: 'Chishti Marquee',
      venueShort: 'Chishti Marquee, Lahore',
      venueAddr: 'Quaid-e-Azam Interchange, GT Road, Lahore',
      mapUrl: 'https://share.google/XNFxVII8fAcUxwnCI',
      tagline: 'A joyous Walima reception celebrating the newlyweds',
      dressNote: '',
      medallion: ASSETS.medWalima,
      itinerary: [
        { time: '6:00 PM', title: 'Reception & Welcome', detail: 'Warm welcome & family portraits' },
        { time: '7:00 PM', title: 'Grand Couple Entry', detail: 'Welcoming the newlyweds' },
        { time: '8:00 PM', title: 'Walima Dinner', detail: 'Celebratory feast served with family & friends' }
      ],
      schedule: [
        { time: '6:00 PM', label: 'Reception & Welcome' },
        { time: '7:00 PM', label: 'Grand Couple Entry' },
        { time: '8:00 PM', label: 'Walima Dinner' }
      ],
      calendarEvent: {
        summary: 'Walima Reception - H & J',
        description:
          'You are cordially invited to the Walima Reception at Chishti Marquee, Quaid-e-Azam Interchange, GT Road, Lahore.\n\nDate: Monday, 1 February 2027\nTiming: 6:00 PM – 9:00 PM\n\nLocation: https://share.google/XNFxVII8fAcUxwnCI\n\nContact: 03224868128',
        location: 'Chishti Marquee, Quaid-e-Azam Interchange, GT Road, Lahore',
        filename: 'walima-reception.ics',
        uid: 'tanveer-hussain-walima-20270201',
        dtstart: '20270201T130000Z',
        dtend: '20270201T160000Z'
      }
    }
  };

  // Option 2: Non-guessable private short codes for every combination of the 3 functions
  const PRIVATE_INVITES = {
    m7k2: ['mehndi'],
    b4r9: ['baraat'],
    w6n3: ['walima'],
    mb8q: ['mehndi', 'baraat'],
    bw5v: ['baraat', 'walima'],
    mw3t: ['mehndi', 'walima'],
    f9x4: ['mehndi', 'baraat', 'walima'],
    mehndi: ['mehndi'],
    baraat: ['baraat'],
    walima: ['walima'],
    all: ['mehndi', 'baraat', 'walima'],
    full: ['mehndi', 'baraat', 'walima']
  };

  function detectInviteCode() {
    try {
      const url = new URL(window.location.href);
      const pathMatch = url.pathname.match(/\/i\/([a-z0-9_-]+)\/?$/i);
      const directMatch = url.pathname.match(/^\/(mehndi|baraat|walima|all|full)\/?$/i);
      const hashMatch = url.hash.match(/(?:i=|\/i\/)([a-z0-9_-]+)/i);
      const raw = (
        (pathMatch && pathMatch[1]) ||
        (directMatch && directMatch[1]) ||
        url.searchParams.get('i') ||
        url.searchParams.get('code') ||
        (hashMatch && hashMatch[1]) ||
        ''
      )
        .trim()
        .toLowerCase();
      if (!raw) return 'f9x4';
      return Object.prototype.hasOwnProperty.call(PRIVATE_INVITES, raw) ? raw : null;
    } catch {
      return 'f9x4';
    }
  }

  function joinNames(items) {
    if (items.length <= 1) return items[0] || '';
    if (items.length === 2) return `${items[0]} & ${items[1]}`;
    return `${items.slice(0, -1).join(', ')} & ${items[items.length - 1]}`;
  }

  function getEventConfig(inviteCode) {
    const keys = (inviteCode && PRIVATE_INVITES[inviteCode]) || null;
    if (!keys || keys.length === 0) return null;

    const events = keys.map((k) => EVENT_CATALOG[k]);
    const first = events[0];
    const isSingle = events.length === 1;
    const isAll = events.length === 3;
    const labelList = events.map((e) => e.label);
    const dayNums = events.map((e) => e.dayNum);

    const heroSubtitle = isSingle
      ? first.title
      : isAll
      ? 'Wedding Celebrations'
      : `${labelList[0]} & ${labelList[1]}`;

    const heroDate = isSingle
      ? first.heroDate
      : isAll
      ? '30 & 31 JAN · 1 FEB · 2027'
      : `${dayNums[0]} & ${dayNums[1]} · JANUARY · 2027`;

    const heroCity = isSingle
      ? `${first.timing} · ${first.venueName}`
      : `${first.timing} · Lahore`;

    const doorSub = isSingle
      ? first.doorSub
      : isAll
      ? 'WEDDING CELEBRATIONS · 30 JAN – 1 FEB 2027'
      : `${labelList[0].toUpperCase()} & ${labelList[1].toUpperCase()} · ${dayNums[0]} & ${dayNums[1]} JAN 2027`;

    const calFooter = isSingle
      ? first.dayFooter
      : isAll
      ? 'JAN 30, 31 & FEB 1, 2027'
      : `JAN ${dayNums[0]} & ${dayNums[1]}, 2027`;

    const bigDayKicker = isSingle ? 'THE BIG DAY' : 'THE CELEBRATIONS';
    const bigDayDate = isSingle
      ? first.bigDayDate
      : isAll
      ? '30 JAN – 1 FEB 2027'
      : `${dayNums[0]} & ${dayNums[1]} JANUARY 2027`;

    const dearP1 =
      'With the blessings of Almighty Allah, Mr & Mrs. Hafiz Tanveer Hussain invite you to the wedding of their beloved';

    const dearP2 = 'Your presence, love, and heartfelt prayers are the greatest blessing we could ask for as our families begin this new chapter together.';

    const hintLabel = isSingle ? first.title : isAll ? 'Wedding Celebrations' : `${labelList[0]} & ${labelList[1]}`;
    const primaryTheme = isSingle ? (first.themeKey || first.key) : 'royal';

    const coupleName1 = 'HAFIZ TANVEER HUSSAIN';
    const coupleName2 = 'MUHAMMAD JAVED';
    const coupleDoorsBrand = 'H & J';
    const coupleHighlightText = 'Daughter weds Son of Mr & Mrs. Muhammad Javed';
    const coupleBigDayText = 'H & J';
    const coupleTitleText = 'Hafiz Tanveer Hussain Family';

    return {
      inviteCode,
      primaryTheme,
      events,
      hintLabel,
      hero: {
        subtitle: heroSubtitle,
        name1: coupleName1,
        weds: '&',
        name2: coupleName2,
        date: heroDate,
        city: heroCity,
        scroll: 'Scroll',
        doorsBrand: coupleDoorsBrand,
        seal1: 'H',
        seal2: 'J',
        doorsBrandSub: doorSub,
        doorsPromptLine: 'A royal invitation awaits inside',
        doorsPromptCta: 'Break Seal & Open'
      },
      countdownBanner: {
        eyebrow: 'IN LAHORE,\nWITH YOU AT THE HEART OF IT',
        title: 'Countdown',
        until: first.countdownUntil,
        days: 'DAYS',
        hours: 'HOURS',
        minutes: 'MINUTES',
        seconds: 'SECONDS',
        targetDate: first.isoStart
      },
      dearFamily: {
        bismillah: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ',
        title: 'Dear family and\nfriends',
        p1: dearP1,
        coupleHighlight: coupleHighlightText,
        p2: dearP2
      },
      saveDate: {
        title: isSingle ? 'Save the date' : 'Save the dates',
        monthYear: 'JANUARY 2027',
        weekdays: ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'],
        dateFooter: calFooter,
        bigDayKicker,
        bigDayDate,
        bigDayCouple: coupleBigDayText,
        replayLabel: 'Replay Flip',
        events
      },
      threeEvenings: {
        title: isSingle ? 'The evening' : 'The evenings',
        events
      },
      venue: {
        title: 'Where to come',
        mapBtn: 'OPEN IN MAPS',
        venues: events.map((ev) => ({
          key: ev.key,
          tab: ev.tabLabel,
          event: `${ev.shortDate} · ${ev.timing}`,
          name: ev.venueName,
          addr: ev.venueAddr,
          mapUrl: ev.mapUrl,
          schedule: ev.schedule
        }))
      },
      gallery: {
        title: 'A Few Moments'
      },
      signoff: {
        verseArabic: 'وَخَلَقْنَاكُمْ أَزْوَاجًا',
        verseTranslation: 'And We created you in pairs',
        verseRef: "(Al-Qur'an 78:8 — Surah An-Naba)",
        duaArabic: 'بَارَكَ اللهُ لَكُمَا وَبَارَكَ عَلَيْكُمَا وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ',
        duaTranslation:
          'May Allah bless you both, and shower His blessings upon you, and bring you together in goodness.',
        closing: 'With love & heartfelt prayers',
        brand: 'FAMILY OF HAFIZ TANVEER HUSSAIN'
      },
      boot: {
        bismillah: 'In the name of Allah, the Most Gracious, the Most Merciful',
        title: coupleTitleText,
        status: 'Opening your invitation…'
      }
    };
  }

  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v === undefined || v === null || v === false) continue;
      if (k === 'className') node.className = v;
      else if (k === 'textContent') node.textContent = v;
      else if (k === 'style' && typeof v === 'object') Object.assign(node.style, v);
      else if (k.startsWith('on') && typeof v === 'function') node.addEventListener(k.slice(2).toLowerCase(), v);
      else node.setAttribute(k, v === true ? '' : String(v));
    }
    for (const child of Array.isArray(children) ? children : [children]) {
      if (child === null || child === undefined || child === false) continue;
      node.appendChild(typeof child === 'string' || typeof child === 'number' ? document.createTextNode(String(child)) : child);
    }
    return node;
  }

  function svgEl(tag, attrs = {}, children = []) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) {
        node.setAttribute(k === 'className' ? 'class' : k, String(v));
      }
    }
    for (const child of Array.isArray(children) ? children : [children]) {
      if (child) node.appendChild(child);
    }
    return node;
  }

  function buildTopArchArt(side) {
    const idPrefix = `top_${side}`;
    return svgEl('svg', {
      class: 'door-panel-art',
      viewBox: '0 0 180 220',
      preserveAspectRatio: 'xMidYMid meet'
    }, [
      svgEl('defs', {}, [
        svgEl('linearGradient', { id: `${idPrefix}_gold`, x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#f9ebc2' }),
          svgEl('stop', { offset: '45%', 'stop-color': '#cfa052' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#8f6321' })
        ]),
        svgEl('radialGradient', { id: `${idPrefix}_glow`, cx: '50%', cy: '45%', r: '60%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': 'rgba(130, 26, 40, 0.55)' }),
          svgEl('stop', { offset: '100%', 'stop-color': 'rgba(34, 5, 9, 0.72)' })
        ])
      ]),
      // Recessed maroon arch background
      svgEl('path', {
        d: 'M14 210 L14 82 C14 52, 48 44, 90 14 C132 44, 166 52, 166 82 L166 210 Z',
        fill: `url(#${idPrefix}_glow)`,
        stroke: `url(#${idPrefix}_gold)`,
        'stroke-width': '2'
      }),
      // Scalloped Mughal inner cusped arch
      svgEl('path', {
        d: 'M24 202 L24 94 C20 88, 23 78, 32 76 C31 66, 42 58, 52 62 C56 50, 70 46, 78 52 C82 40, 88 33, 90 28 C92 33, 98 40, 102 52 C110 46, 124 50, 128 62 C138 58, 149 66, 148 76 C157 78, 160 88, 156 94 L156 202 Z',
        fill: 'none',
        stroke: '#e4ce9e',
        'stroke-width': '1.3',
        opacity: '0.88'
      }),
      // Delicate corner rosettes
      svgEl('circle', { cx: '28', cy: '26', r: '6', fill: 'none', stroke: '#d4af66', 'stroke-width': '1', opacity: '0.75' }),
      svgEl('circle', { cx: '28', cy: '26', r: '2.2', fill: '#e4ce9e', opacity: '0.8' }),
      svgEl('circle', { cx: '152', cy: '26', r: '6', fill: 'none', stroke: '#d4af66', 'stroke-width': '1', opacity: '0.75' }),
      svgEl('circle', { cx: '152', cy: '26', r: '2.2', fill: '#e4ce9e', opacity: '0.8' }),
      // Central royal lotus medallion inside arch
      svgEl('g', { transform: 'translate(90 124)' }, [
        svgEl('circle', { r: '34', fill: 'none', stroke: '#d4af66', 'stroke-width': '1.1', opacity: '0.68' }),
        svgEl('circle', { r: '26', fill: 'none', stroke: '#e4ce9e', 'stroke-width': '0.9', 'stroke-dasharray': '3 3', opacity: '0.75' }),
        svgEl('path', {
          d: 'M0 -24 L6 -7 L24 0 L6 7 L0 24 L-6 7 L-24 0 L-6 -7 Z',
          fill: 'none',
          stroke: `url(#${idPrefix}_gold)`,
          'stroke-width': '1.3'
        }),
        svgEl('path', {
          d: 'M-15 -15 L0 -5 L15 -15 L5 0 L15 15 L0 5 L-15 15 L-5 0 Z',
          fill: 'rgba(228, 206, 158, 0.14)',
          stroke: '#d4af66',
          'stroke-width': '0.9'
        }),
        svgEl('circle', { r: '5', fill: `url(#${idPrefix}_gold)` })
      ])
    ]);
  }

  function buildBottomPanelArt(side) {
    const idPrefix = `bot_${side}`;
    return svgEl('svg', {
      class: 'door-panel-art',
      viewBox: '0 0 180 150',
      preserveAspectRatio: 'xMidYMid meet'
    }, [
      svgEl('defs', {}, [
        svgEl('linearGradient', { id: `${idPrefix}_gold`, x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#f5e2af' }),
          svgEl('stop', { offset: '55%', 'stop-color': '#c59241' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#85581b' })
        ])
      ]),
      svgEl('rect', {
        x: '14',
        y: '10',
        width: '152',
        height: '130',
        rx: '4',
        fill: 'rgba(32, 4, 8, 0.65)',
        stroke: `url(#${idPrefix}_gold)`,
        'stroke-width': '1.8'
      }),
      svgEl('rect', {
        x: '22',
        y: '18',
        width: '136',
        height: '114',
        rx: '2',
        fill: 'none',
        stroke: '#e4ce9e',
        'stroke-width': '0.8',
        opacity: '0.55'
      }),
      svgEl('g', { transform: 'translate(90 75)' }, [
        svgEl('polygon', {
          points: '0,-40 34,-18 34,18 0,40 -34,18 -34,-18',
          fill: 'none',
          stroke: `url(#${idPrefix}_gold)`,
          'stroke-width': '1.2',
          opacity: '0.85'
        }),
        svgEl('polygon', {
          points: '0,-28 24,-12 24,12 0,28 -24,12 -24,-12',
          fill: 'rgba(216, 177, 93, 0.1)',
          stroke: '#e4ce9e',
          'stroke-width': '0.9',
          opacity: '0.8'
        }),
        svgEl('circle', { r: '10', fill: 'none', stroke: `url(#${idPrefix}_gold)`, 'stroke-width': '1.2' }),
        svgEl('circle', { r: '3.5', fill: '#f3d997' })
      ])
    ]);
  }

  function buildKnockerSvg(side) {
    const idPrefix = `kn_${side}`;
    return svgEl('svg', {
      viewBox: '0 0 48 72',
      style: 'width:100%;height:100%;display:block;'
    }, [
      svgEl('defs', {}, [
        svgEl('radialGradient', { id: `${idPrefix}_plate`, cx: '42%', cy: '38%', r: '60%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#fff4ca' }),
          svgEl('stop', { offset: '48%', 'stop-color': '#cfa04c' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#784e18' })
        ]),
        svgEl('linearGradient', { id: `${idPrefix}_ring`, x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
          svgEl('stop', { offset: '0%', 'stop-color': '#fff3c4' }),
          svgEl('stop', { offset: '45%', 'stop-color': '#ddb05e' }),
          svgEl('stop', { offset: '100%', 'stop-color': '#85581b' })
        ])
      ]),
      // Ornate lotus mounting plate
      svgEl('circle', { cx: '24', cy: '22', r: '14', fill: `url(#${idPrefix}_plate)`, stroke: '#5d3810', 'stroke-width': '1.2' }),
      svgEl('circle', { cx: '24', cy: '22', r: '10', fill: 'none', stroke: '#7a4e17', 'stroke-width': '0.9', 'stroke-dasharray': '2 2' }),
      svgEl('circle', { cx: '24', cy: '22', r: '4.8', fill: '#6c4314', stroke: '#fbe8b0', 'stroke-width': '1' }),
      // Hanging heavy brass ring
      svgEl('circle', { cx: '24', cy: '44', r: '15.5', fill: 'none', stroke: '#54320d', 'stroke-width': '5.8' }),
      svgEl('circle', { cx: '24', cy: '44', r: '15.5', fill: 'none', stroke: `url(#${idPrefix}_ring)`, 'stroke-width': '3.8' }),
      // Top hinge collar & bottom finial bead
      svgEl('rect', { x: '20', y: '25', width: '8', height: '7', rx: '3', fill: `url(#${idPrefix}_plate)`, stroke: '#5d3810', 'stroke-width': '0.8' }),
      svgEl('circle', { cx: '24', cy: '60', r: '2.8', fill: '#f7e4ac', stroke: '#744b16', 'stroke-width': '0.7' })
    ]);
  }

  function buildDoorPanel(side) {
    return el('div', { className: `palace-door ${side}` }, [
      el('div', { className: 'palace-door-shade', 'aria-hidden': 'true' }),
      el('div', { className: 'door-inner-frame', 'aria-hidden': 'true' }, [
        el('div', { className: 'door-panel-top' }, [buildTopArchArt(side)]),
        el('div', { className: 'door-panel-bottom' }, [buildBottomPanelArt(side)])
      ]),
      el('div', { className: 'door-knocker', 'aria-hidden': 'true' }, [buildKnockerSvg(side)])
    ]);
  }

  function buildTornDivider(topColor, bottomColor, variant = 'A', reverse = false) {
    const svg = svgEl('svg', {
      viewBox: '0 0 1000 30',
      preserveAspectRatio: 'none',
      style: 'width:100%;height:22px;display:block;vertical-align:bottom;'
    }, [
      svgEl('rect', { x: -5, y: -5, width: 1010, height: 26, fill: topColor }),
      svgEl('rect', { x: -5, y: 20, width: 1010, height: 25, fill: bottomColor }),
      svgEl('path', { d: variant === 'B' ? TORN_PATH_B : TORN_PATH_A, fill: bottomColor })
    ]);

    return el('div', {
      className: 'torn-divider-wrapper',
      'aria-hidden': 'true',
      style: {
        background: 'transparent',
        lineHeight: '0',
        width: '100%',
        marginTop: '-3px',
        marginBottom: '-3px',
        position: 'relative',
        zIndex: '2',
        transform: reverse ? 'scaleX(-1)' : 'none',
        pointerEvents: 'none'
      }
    }, [svg]);
  }

  function buildGoogleCalendarUrl(calEvent) {
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: calEvent.summary,
      dates: `${calEvent.dtstart}/${calEvent.dtend}`,
      ctz: 'Asia/Karachi',
      details: calEvent.description,
      location: calEvent.location
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  function escapeIcsText(str) {
    return String(str || '')
      .replace(/\\/g, '\\\\')
      .replace(/\n/g, '\\n')
      .replace(/,/g, '\\,')
      .replace(/;/g, '\\;');
  }

  function downloadIcsFile(calEvents, filename = 'wedding-invitation.ics', toastText) {
    const list = Array.isArray(calEvents) ? calEvents : [calEvents];
    const nowStamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
    const vevents = list.map((ev) =>
      [
        'BEGIN:VEVENT',
        `UID:${ev.uid}@hafiz-tanveer-hussain-wedding`,
        `DTSTAMP:${nowStamp}`,
        `DTSTART:${ev.dtstart}`,
        `DTEND:${ev.dtend}`,
        `SUMMARY:${escapeIcsText(ev.summary)}`,
        `DESCRIPTION:${escapeIcsText(ev.description)}`,
        `LOCATION:${escapeIcsText(ev.location)}`,
        'END:VEVENT'
      ].join('\r\n')
    );
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Hafiz Tanveer Hussain Family//Wedding Invitation//EN',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      ...vevents,
      'END:VCALENDAR'
    ].join('\r\n');
    try {
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showRoyalToast(toastText || 'Calendar file downloaded ✦');
    } catch {
      showRoyalToast('Unable to download calendar file');
    }
  }

  async function shareInvitation(cfg, isUr) {
    const shareUrl = window.location.href;
    const shareTitle = isUr
      ? 'دعوتِ ولیمہ و شادی — اہلِ خانہ حافظ تنویر حسین'
      : 'Hafiz Tanveer Hussain Family — Royal Wedding Invitation';
    const shareText = isUr
      ? 'مسٹر اینڈ مسز حافظ تنویر حسین کی جانب سے شادی کی پُرمسرت تقریبات میں شرکت کی پُرخلوص دعوت (۳۰ جنوری تا ۱ فروری ۲۰۲۷، لاہور)۔'
      : `You are cordially invited to the ${cfg.hintLabel} of the family of Mr & Mrs. Hafiz Tanveer Hussain · 30 Jan – 1 Feb 2027, Lahore.`;
    triggerHaptic(12);
    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        showRoyalToast(isUr ? 'دعوت نامے کا لنک کاپی ہو گیا ✦' : 'Invitation link copied to share ✦');
        return;
      }
    } catch {}
    showRoyalToast(isUr ? 'لنک شیئر کرنے کے لیے تیار ہے ✦' : 'Ready to share invitation link ✦');
  }

  let toastTimer = null;
  let toastEl = null;
  function showRoyalToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl && toastEl.classList.remove('show');
    }, 2600);
  }

  function attachSoftTilt(node, maxDeg = 3.5) {
    if (!node || !window.matchMedia || !window.matchMedia('(hover: hover)').matches) return;
    node.addEventListener('pointermove', (e) => {
      const r = node.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      node.style.transform = `perspective(900px) rotateY(${(nx * maxDeg * 2).toFixed(2)}deg) rotateX(${(-ny * maxDeg * 2).toFixed(2)}deg)`;
    });
    node.addEventListener('pointerleave', () => {
      node.style.transform = '';
    });
  }

  function buildVenueArchCrownSvg() {
    return svgEl(
      'svg',
      {
        class: 'venue-crown-svg',
        viewBox: '0 0 320 56',
        fill: 'none',
        'aria-hidden': 'true'
      },
      [
        svgEl('path', {
          d: 'M8 52 C52 52, 86 38, 120 20 C138 11, 150 6, 160 3 C170 6, 182 11, 200 20 C234 38, 268 52, 312 52',
          stroke: 'currentColor',
          'stroke-width': '1.6',
          'stroke-linecap': 'round'
        }),
        svgEl('path', {
          d: 'M32 52 C72 48, 102 36, 132 21 C146 14, 154 10, 160 8 C166 10, 174 14, 188 21 C218 36, 248 48, 288 52',
          stroke: 'currentColor',
          'stroke-width': '0.9',
          opacity: '0.55',
          'stroke-linecap': 'round'
        }),
        svgEl('polygon', {
          points: '160,13 165,20 160,27 155,20',
          fill: 'currentColor',
          opacity: '0.85'
        }),
        svgEl('circle', { cx: '160', cy: '3.5', r: '2.2', fill: 'currentColor' }),
        svgEl('circle', { cx: '112', cy: '25', r: '1.6', fill: 'currentColor', opacity: '0.72' }),
        svgEl('circle', { cx: '208', cy: '25', r: '1.6', fill: 'currentColor', opacity: '0.72' })
      ]
    );
  }

  function getCountdown(targetIso) {
    const diff = new Date(targetIso || '2026-12-19T19:00:00+05:00') - new Date();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000)
    };
  }

  const detectGuestName = () => {
    try {
      const qs = new URLSearchParams(window.location.search);
      const raw = (qs.get('to') || qs.get('guest') || '').trim();
      if (!raw) return '';
      return raw.replace(/\s+/g, ' ').slice(0, 60);
    } catch {
      return '';
    }
  };

  const triggerHaptic = (pattern = 14) => {
    try {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
    } catch {}
  };

  let chimeCtx = null;
  function playRoyalDoorChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!chimeCtx) chimeCtx = new AudioCtx();
      if (chimeCtx.state === 'suspended') chimeCtx.resume().catch(() => {});
      const now = chimeCtx.currentTime;
      const notes = [293.66, 440.0, 587.33, 739.99, 880.0];
      notes.forEach((freq, i) => {
        const osc = chimeCtx.createOscillator();
        const gain = chimeCtx.createGain();
        osc.type = i % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.085);
        gain.gain.setValueAtTime(0.0001, now + i * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.032 / (1 + i * 0.25), now + i * 0.085 + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 1.35);
        osc.connect(gain);
        gain.connect(chimeCtx.destination);
        osc.start(now + i * 0.085);
        osc.stop(now + i * 0.085 + 1.4);
      });
    } catch {}
  }

  const state = {
    inviteCode: detectInviteCode(),
    guestName: detectGuestName(),
    lang: 'en',
    isPlaying: true,
    isOpening: false,
    isAwake: false,
    doorsOpen: false,
    isRevealed: false,
    glows: { left: false, mid: false, right: false, door: false },
    eveningTab: 0,
    venueTab: 0,
    galleryIndex: 0
  };

  let audioEl = null;
  let audioRaf = null;
  let viewportEl = null;
  let observer = null;
  let countdownTimer = null;

  function fadeAudio(targetVol, durationMs = 1000, onDone) {
    if (!audioEl) return;
    if (audioRaf) {
      cancelAnimationFrame(audioRaf);
      audioRaf = null;
    }
    const startVol = audioEl.volume;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min((now - t0) / durationMs, 1);
      const eased = 0.5 - 0.5 * Math.cos(p * Math.PI);
      audioEl.volume = Math.max(0, Math.min(1, startVol + (targetVol - startVol) * eased));
      if (p < 1) {
        audioRaf = requestAnimationFrame(step);
      } else {
        audioEl.volume = targetVol;
        audioRaf = null;
        if (onDone) onDone();
      }
    };
    audioRaf = requestAnimationFrame(step);
  }

  let audioUnlocked = false;
  let pausedByBackground = false;
  let bgAudioGuardBound = false;

  function suspendAudioForBackground() {
    if (!audioEl) return;
    if (audioRaf) {
      cancelAnimationFrame(audioRaf);
      audioRaf = null;
    }
    if (state.isPlaying && (!audioEl.paused || state.isOpening)) {
      pausedByBackground = true;
    }
    audioEl.muted = true;
    try {
      if (!audioEl.paused) audioEl.pause();
    } catch {}
    updateControlsUI();
  }

  function resumeAudioFromBackground() {
    if (!audioEl || !pausedByBackground) return;
    if (document.hidden || (typeof document.hasFocus === 'function' && !document.hasFocus())) return;
    pausedByBackground = false;
    if (!state.isPlaying || !state.isRevealed) return;
    audioEl.muted = false;
    audioEl.volume = 0;
    audioEl
      .play()
      .then(() => {
        updateControlsUI();
        fadeAudio(0.85, 650);
      })
      .catch(() => {
        state.isPlaying = false;
        updateControlsUI();
      });
  }

  function bindBackgroundAudioGuard() {
    if (bgAudioGuardBound) return;
    bgAudioGuardBound = true;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) suspendAudioForBackground();
      else resumeAudioFromBackground();
    });
    window.addEventListener('pagehide', suspendAudioForBackground);
    window.addEventListener('blur', suspendAudioForBackground);
    window.addEventListener('focus', () => {
      if (!document.hidden) resumeAudioFromBackground();
    });
    window.addEventListener('pageshow', () => {
      if (!document.hidden) resumeAudioFromBackground();
    });
  }

  function unlockAudioOnTap() {
    if (!audioEl || audioUnlocked) return;
    audioUnlocked = true;
    try {
      if (audioEl.preload !== 'auto') audioEl.preload = 'auto';
      audioEl.muted = true;
      audioEl.volume = 0;
      const p = audioEl.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          audioEl.muted = false;
        });
      }
    } catch {
      audioEl.muted = false;
    }
  }

  function triggerIgniteAudio() {
    if (!audioEl) return;
    if (document.hidden || (typeof document.hasFocus === 'function' && !document.hasFocus())) {
      pausedByBackground = true;
      audioEl.muted = true;
      try {
        audioEl.pause();
      } catch {}
      updateControlsUI();
      return;
    }
    pausedByBackground = false;
    audioEl.muted = false;
    try {
      audioEl.currentTime = 0;
    } catch {}
    if (audioEl.paused) {
      audioEl.volume = 0;
      audioEl
        .play()
        .then(() => {
          state.isPlaying = true;
          updateControlsUI();
          fadeAudio(0.85, 1600);
        })
        .catch(() => {
          state.isPlaying = false;
          updateControlsUI();
        });
    } else {
      state.isPlaying = true;
      updateControlsUI();
      fadeAudio(0.85, 1600);
    }
  }

  function toggleAudio() {
    if (!audioEl) return;
    pausedByBackground = false;
    if (state.isPlaying && !audioEl.paused) {
      state.isPlaying = false;
      updateControlsUI();
      fadeAudio(0, 800, () => {
        audioEl.pause();
      });
    } else {
      state.isPlaying = true;
      audioEl.muted = false;
      updateControlsUI();
      if (audioEl.paused) {
        audioEl.volume = 0;
        audioEl
          .play()
          .then(() => fadeAudio(0.8, 1200))
          .catch(() => {
            state.isPlaying = false;
            updateControlsUI();
          });
      } else {
        fadeAudio(0.8, 1000);
      }
    }
  }

  let controlsRefs = null;
  function updateControlsUI() {
    if (!controlsRefs) return;
    const { wrapper, audioBtn } = controlsRefs;
    const isUr = state.lang === 'ur';
    const isActivelyPlaying = state.isPlaying && !pausedByBackground;
    wrapper.className = `floating-controls ${state.isRevealed ? 'revealed-active' : 'sealed-lang-only'}`;
    audioBtn.className = `audio-btn ${isActivelyPlaying ? 'playing' : ''}`;
    audioBtn.setAttribute(
      'aria-label',
      isUr
        ? isActivelyPlaying
          ? 'موسیقی بند کریں'
          : 'موسیقی چلائیں'
        : isActivelyPlaying
        ? 'Mute music'
        : 'Play music'
    );
    audioBtn.removeAttribute('aria-pressed');
    audioBtn.title = isUr ? (isActivelyPlaying ? 'موسیقی بند کریں' : 'موسیقی چلائیں') : isActivelyPlaying ? 'Mute music' : 'Play music';
    if (controlsRefs.atelierAudioBtn) {
      controlsRefs.atelierAudioBtn.textContent = isUr
        ? isActivelyPlaying
          ? '♪ موسیقی جاری ہے'
          : '♪ موسیقی بند ہے'
        : isActivelyPlaying
        ? '♪ Sound On'
        : '♪ Sound Off';
    }
    audioBtn.innerHTML = '';
    if (isActivelyPlaying) {
      audioBtn.appendChild(
        el('div', { className: 'equalizer-bars', 'aria-hidden': 'true' }, [
          el('span', { className: 'bar bar-1' }),
          el('span', { className: 'bar bar-2' }),
          el('span', { className: 'bar bar-3' })
        ])
      );
    } else {
      audioBtn.appendChild(
        svgEl('svg', {
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': 2,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          class: 'audio-icon'
        }, [
          svgEl('path', { d: 'M11 5L6 9H2v6h4l5 4V5z' }),
          svgEl('line', { x1: 23, y1: 9, x2: 17, y2: 15 }),
          svgEl('line', { x1: 17, y1: 9, x2: 23, y2: 15 })
        ])
      );
    }
  }

  function revealVisibleFadeNodes() {
    if (!viewportEl || !state.isRevealed) return;
    const vpRect = viewportEl.getBoundingClientRect();
    viewportEl.querySelectorAll('.fade-in-up:not(.visible)').forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top <= vpRect.bottom + 180 && rect.bottom >= vpRect.top - 180) {
        node.classList.add('visible');
      }
    });
  }

  function setupScrollObserver() {
    if (observer) observer.disconnect();
    if (!viewportEl) return;
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible');
        });
      },
      { root: viewportEl, rootMargin: '80px 0px 80px 0px', threshold: 0.01 }
    );
    viewportEl.querySelectorAll('.fade-in-up').forEach((node) => {
      observer.observe(node);
    });
    revealVisibleFadeNodes();
    setTimeout(revealVisibleFadeNodes, 180);
  }

  let flipController = null;

  function buildFloralFrameSvg(dayNum = 14) {
    const gradId = `floralGold_${dayNum}`;
    return svgEl(
      'svg',
      {
        class: 'floral-frame-svg',
        viewBox: '0 0 44 44',
        fill: 'none',
        'aria-hidden': 'true'
      },
      [
        svgEl('defs', {}, [
          svgEl('linearGradient', { id: gradId, x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
            svgEl('stop', { offset: '0%', 'stop-color': '#fff5cf' }),
            svgEl('stop', { offset: '45%', 'stop-color': '#e4bd67' }),
            svgEl('stop', { offset: '100%', 'stop-color': '#a67428' })
          ])
        ]),
        svgEl('circle', {
          cx: '22',
          cy: '22',
          r: '16.5',
          fill: 'rgba(228, 189, 103, 0.16)',
          stroke: `url(#${gradId})`,
          'stroke-width': '1.2'
        }),
        svgEl('circle', {
          cx: '22',
          cy: '22',
          r: '19.5',
          stroke: 'rgba(228, 206, 158, 0.55)',
          'stroke-width': '0.65',
          'stroke-dasharray': '2 2.4'
        }),
        svgEl('path', {
          d: 'M7 16 C5.5 20, 5.5 24, 7.5 28 M37 16 C38.5 20, 38.5 24, 36.5 28',
          stroke: `url(#${gradId})`,
          'stroke-width': '1.15',
          'stroke-linecap': 'round'
        }),
        svgEl('path', {
          d: 'M15 6.5 C19.5 4.8, 24.5 4.8, 29 6.5 M15 37.5 C19.5 39.2, 24.5 39.2, 29 37.5',
          stroke: `url(#${gradId})`,
          'stroke-width': '1.1',
          'stroke-linecap': 'round'
        }),
        svgEl('ellipse', { cx: '7.2', cy: '17', rx: '2.1', ry: '1.1', transform: 'rotate(-28 7.2 17)', fill: '#f3d88e' }),
        svgEl('ellipse', { cx: '6.6', cy: '22', rx: '2.2', ry: '1.05', transform: 'rotate(-5 6.6 22)', fill: '#d8ab4e' }),
        svgEl('ellipse', { cx: '7.5', cy: '27', rx: '2.1', ry: '1.1', transform: 'rotate(28 7.5 27)', fill: '#f3d88e' }),
        svgEl('ellipse', { cx: '36.8', cy: '17', rx: '2.1', ry: '1.1', transform: 'rotate(28 36.8 17)', fill: '#f3d88e' }),
        svgEl('ellipse', { cx: '37.4', cy: '22', rx: '2.2', ry: '1.05', transform: 'rotate(5 37.4 22)', fill: '#d8ab4e' }),
        svgEl('ellipse', { cx: '36.5', cy: '27', rx: '2.1', ry: '1.1', transform: 'rotate(-28 36.5 27)', fill: '#f3d88e' }),
        svgEl('circle', { cx: '22', cy: '4.2', r: '1.45', fill: '#fff1bd' }),
        svgEl('circle', { cx: '18.2', cy: '5.1', r: '0.95', fill: '#e8c474' }),
        svgEl('circle', { cx: '25.8', cy: '5.1', r: '0.95', fill: '#e8c474' }),
        svgEl('circle', { cx: '22', cy: '39.8', r: '1.45', fill: '#fff1bd' }),
        svgEl('circle', { cx: '18.2', cy: '38.9', r: '0.95', fill: '#e8c474' }),
        svgEl('circle', { cx: '25.8', cy: '38.9', r: '0.95', fill: '#e8c474' })
      ]
    );
  }

  function buildCalMughalCrownSvg() {
    return svgEl(
      'svg',
      {
        class: 'cal-mughal-crown',
        viewBox: '0 0 280 42',
        fill: 'none',
        'aria-hidden': 'true'
      },
      [
        svgEl('defs', {}, [
          svgEl('linearGradient', { id: 'calCrownGold', x1: '0%', y1: '0%', x2: '100%', y2: '0%' }, [
            svgEl('stop', { offset: '0%', 'stop-color': 'rgba(244,218,146,0)' }),
            svgEl('stop', { offset: '22%', 'stop-color': '#e4bd67' }),
            svgEl('stop', { offset: '50%', 'stop-color': '#fff6d4' }),
            svgEl('stop', { offset: '78%', 'stop-color': '#e4bd67' }),
            svgEl('stop', { offset: '100%', 'stop-color': 'rgba(244,218,146,0)' })
          ])
        ]),
        svgEl('path', {
          d: 'M10 38 C46 38, 72 32, 96 24 C116 18, 128 10, 140 4 C152 10, 164 18, 184 24 C208 32, 234 38, 270 38',
          stroke: 'url(#calCrownGold)',
          'stroke-width': '1.35',
          'stroke-linecap': 'round'
        }),
        svgEl('path', {
          d: 'M34 38 C64 38, 86 33, 106 27 C122 22, 131 15, 140 11 C149 15, 158 22, 174 27 C194 33, 216 38, 246 38',
          stroke: 'url(#calCrownGold)',
          'stroke-width': '0.65',
          'stroke-opacity': '0.55'
        }),
        svgEl('polygon', {
          points: '140,15 144,21 140,27 136,21',
          fill: '#fff5cf'
        }),
        svgEl('circle', { cx: '124', cy: '25', r: '1.5', fill: '#e4bd67' }),
        svgEl('circle', { cx: '156', cy: '25', r: '1.5', fill: '#e4bd67' })
      ]
    );
  }

  function buildCoutureCalPlaque(monthData, weekdays, invitedEvents, calFooter, onSelectEvent) {
    const isUr = state.lang === 'ur';
    const list = Array.isArray(invitedEvents) ? invitedEvents : [];
    const hasJan = list.some((e) => e.key === 'mehndi' || e.key === 'baraat');
    const hasFeb = list.some((e) => e.key === 'walima');
    const niceMonth = isUr
      ? hasJan && hasFeb
        ? 'جنوری – فروری'
        : hasFeb
        ? 'فروری'
        : 'جنوری'
      : hasJan && hasFeb
      ? 'Jan – Feb'
      : hasFeb
      ? 'February'
      : 'January';

    const formatCalShortName = (ev) => {
      if (isUr) {
        if (ev.key === 'mehndi') return 'تقریبِ\nمہندی';
        if (ev.key === 'baraat') return 'تقریبِ\nبارات';
        if (ev.key === 'walima') return 'تقریبِ\nولیمہ';
        return ev.label;
      }
      if (ev.key === 'mehndi') return 'Mehndi\nCeremony';
      if (ev.key === 'baraat') return 'Baraat\nCeremony';
      if (ev.key === 'walima') return 'Walima\nReception';
      return ev.label;
    };

    const getDayShort = (ev) => {
      if (isUr) {
        if (ev.key === 'mehndi') return 'ہفتہ · جنوری';
        if (ev.key === 'baraat') return 'اتوار · جنوری';
        return 'پیر · فروری';
      }
      if (ev.key === 'mehndi') return 'SAT · JAN';
      if (ev.key === 'baraat') return 'SUN · JAN';
      return 'MON · FEB';
    };

    const triptych = el(
      'div',
      { className: 'date-ribbons-stack', 'data-count': String(list.length) },
      list.map((ev, idx) => {
        const isCenterCrown = list.length === 3 && idx === 1;
        const evTitle = isUr
          ? ev.key === 'mehndi'
            ? 'تقریبِ مہندی'
            : ev.key === 'baraat'
            ? 'تقریبِ بارات'
            : 'تقریبِ ولیمہ'
          : ev.title;
        const evVenue = isUr
          ? ev.key === 'mehndi'
            ? 'کرسٹل میرج ہال، لاہور'
            : ev.key === 'baraat'
            ? 'رحمت بینکوئٹ ہال، لاہور'
            : 'چشتی مارکی، لاہور'
          : ev.venueName;
        const evMonth = isUr
          ? ev.key === 'walima'
            ? 'فروری'
            : 'جنوری'
          : ev.key === 'walima'
          ? 'FEB'
          : 'JAN';
        const evDayName = isUr
          ? ev.key === 'mehndi'
            ? 'ہفتہ'
            : ev.key === 'baraat'
            ? 'اتوار'
            : 'پیر'
          : ev.key === 'mehndi'
          ? 'SAT'
          : ev.key === 'baraat'
          ? 'SUN'
          : 'MON';

        return el(
          'div',
          {
            className: `date-pass-ribbon${isCenterCrown ? ' is-crown' : ''}`,
            'data-fn-theme': ev.key,
            style: { '--day-idx': String(idx) }
          },
          [
            el(
              'button',
              {
                type: 'button',
                className: 'pass-main-btn',
                onClick: () => {
                  if (typeof onSelectEvent === 'function') onSelectEvent(idx);
                }
              },
              [
                el('span', { className: 'pass-date-badge', 'aria-hidden': 'true' }, [
                  el('span', { className: 'pass-weekday', textContent: evDayName }),
                  el('span', { className: 'pass-day-num', textContent: String(ev.dayNum).padStart(2, '0') }),
                  el('span', { className: 'pass-month', textContent: evMonth })
                ]),
                el('span', { className: 'pass-info' }, [
                  el('span', { className: 'pass-title-row' }, [
                    el('span', { className: 'pillar-gem', 'aria-hidden': 'true' }),
                    el('span', { className: 'pass-title', textContent: evTitle }),
                    isCenterCrown
                      ? el('span', { className: 'pass-crown-tag', textContent: isUr ? 'مرکزی' : 'Main' })
                      : null
                  ]),
                  el('span', { className: 'pass-venue', textContent: `⌖ ${evVenue}` }),
                  el('span', { className: 'pass-time', textContent: isUr ? 'شام ۶:۰۰ تا ۹:۰۰ بجے' : ev.timing })
                ])
              ]
            ),
            el('div', { className: 'pass-actions' }, [
              el('a', {
                className: 'pillar-save',
                href: buildGoogleCalendarUrl(ev.calendarEvent),
                target: '_blank',
                rel: 'noopener noreferrer',
                'aria-label': isUr ? `${evTitle} کیلنڈر میں محفوظ کریں` : `Save ${ev.title} to Google Calendar`,
                textContent: isUr ? '+ محفوظ' : '+ Save',
                onClick: () => {
                  showRoyalToast(isUr ? `${evTitle} کے لیے کیلنڈر کھل رہا ہے ✦` : `Opening Calendar for ${ev.title} ✦`);
                }
              }),
              el('span', { className: 'pass-arrow', 'aria-hidden': 'true', textContent: isUr ? '‹' : '›' })
            ])
          ]
        );
      })
    );

    const header = el('div', { className: 'royal-cal-header-stack' }, [
      buildCalMughalCrownSvg(),
      el('div', { className: 'royal-cal-month-display', textContent: niceMonth }),
      el('div', { className: 'royal-cal-year-row' }, [
        el('span', { className: 'royal-cal-line' }),
        el('span', { className: 'royal-cal-year', textContent: isUr ? '۲۰۲۷' : '2027' }),
        el('span', { className: 'royal-cal-line right' })
      ])
    ]);

    return el('div', { className: 'royal-cal-page couture-suite' }, [
      el('span', { className: 'ec-corner tl', 'aria-hidden': 'true' }),
      el('span', { className: 'ec-corner tr', 'aria-hidden': 'true' }),
      el('span', { className: 'ec-corner bl', 'aria-hidden': 'true' }),
      el('span', { className: 'ec-corner br', 'aria-hidden': 'true' }),
      header,
      triptych,
      el('p', {
        className: 'cal-tap-hint',
        textContent: isUr
          ? 'تفصیلات کے لیے تقریب منتخب کریں · کیلنڈر میں محفوظ کریں'
          : 'Tap any ceremony to view details · + Save to calendar'
      }),
      list.length > 1
        ? el(
            'button',
            {
              type: 'button',
              className: 'cal-download-all-btn',
              onClick: () =>
                downloadIcsFile(
                  list.map((e) => e.calendarEvent),
                  'hafiz-tanveer-hussain-wedding.ics',
                  isUr ? 'تمام تقریبات کیلنڈر فائل میں محفوظ ہو گئیں ✦' : 'All ceremonies saved (.ics) ✦'
                )
            },
            [
              svgEl(
                'svg',
                {
                  viewBox: '0 0 24 24',
                  fill: 'none',
                  stroke: 'currentColor',
                  'stroke-width': 2,
                  'stroke-linecap': 'round',
                  'stroke-linejoin': 'round',
                  'aria-hidden': 'true'
                },
                [
                  svgEl('path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }),
                  svgEl('polyline', { points: '7 10 12 15 17 10' }),
                  svgEl('line', { x1: 12, y1: 15, x2: 12, y2: 3 })
                ]
              ),
              el('span', { textContent: isUr ? 'تمام تاریخیں کیلنڈر میں محفوظ کریں (.ics)' : 'Download All Dates (.ics)' })
            ]
          )
        : null
    ]);
  }

  function initRoyalFlipCalendar(
    sectionEl,
    upperEl,
    stageEl,
    deckEl,
    fxCanvas,
    weekdays,
    invitedEvents,
    calFooter,
    initialTheme,
    onSelectEvent
  ) {
    if (flipController) flipController.destroy();

    const timers = [];
    let flipObs = null;
    let rafId = null;
    let startedOnce = false;
    let activeFlipRun = 0;

    let currentCanvas = fxCanvas;
    let currentTheme = initialTheme;
    let destroyed = false;

    let palette = (CANVAS_THEME_PALETTES[currentTheme] || CANVAS_THEME_PALETTES.royal).embers;
    let ctx = null;
    const fx = {
      w: 0,
      h: 0,
      dpr: Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.5),
      particles: [],
      running: false,
      elapsed: 0,
      lastT: performance.now()
    };

    const ensure2DContext = () => {
      if (ctx) return ctx;
      ctx = currentCanvas.getContext('2d');
      return ctx;
    };

    const measureFx = () => {
      if (!ctx) return;
      const r = upperEl.getBoundingClientRect();
      fx.w = r.width || 340;
      fx.h = r.height || 420;
      currentCanvas.width = fx.w * fx.dpr;
      currentCanvas.height = fx.h * fx.dpr;
      ctx.setTransform(fx.dpr, 0, 0, fx.dpr, 0, 0);
    };

    const spawnParticles = () => {
      if (prefersReducedMotion()) return;
      if (!ensure2DContext()) return;
      measureFx();
      fx.particles = [];
      const cx = fx.w * 0.5;
      const cy = fx.h * 0.48;
      for (let i = 0; i < 36; i++) {
        const angle = (Math.PI * 2 * i) / 36 + (Math.random() - 0.5) * 0.35;
        const speed = 16 + Math.random() * 44;
        const life = 2.6 + Math.random() * 2.4;
        fx.particles.push({
          x: cx + (Math.random() - 0.5) * 90,
          y: cy + (Math.random() - 0.5) * 70,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 18,
          r: 0.9 + Math.random() * 1.9,
          life,
          t: Math.random() * 0.25,
          tw: 2.2 + Math.random() * 3,
          ph: Math.random() * Math.PI * 2,
          col: palette[Math.floor(Math.random() * palette.length)]
        });
      }
      fx.elapsed = 0;
      fx.running = true;
      fx.lastT = performance.now();
      if (!rafId) rafId = requestAnimationFrame(tickFx);
    };

    const tickFx = (now) => {
      const dt = Math.min((now - fx.lastT) / 1000, 0.05);
      fx.lastT = now;
      fx.elapsed += dt;
      ctx.clearRect(0, 0, fx.w, fx.h);

      let alive = 0;
      for (let i = 0; i < fx.particles.length; i++) {
        const p = fx.particles[i];
        p.t += dt;
        if (p.t >= p.life) continue;
        alive++;
        p.vx *= 0.992;
        p.vy = p.vy * 0.992 - 6 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;

        const progress = p.t / p.life;
        const env = progress < 0.14 ? progress / 0.14 : Math.max(0, 1 - (progress - 0.14) / 0.86);
        const tw = 0.65 + 0.35 * Math.sin(fx.elapsed * p.tw + p.ph);
        const alpha = env * tw * 0.82;
        if (alpha <= 0.01) continue;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (alive > 0 && fx.running) {
        rafId = requestAnimationFrame(tickFx);
      } else {
        fx.running = false;
        rafId = null;
        ctx.clearRect(0, 0, fx.w, fx.h);
      }
    };

    const clearAllTimers = () => {
      while (timers.length) clearTimeout(timers.pop());
    };

    const targetMonth = FLIP_MONTHS[FLIP_MONTHS.length - 1];
    deckEl.innerHTML = '';
    deckEl.appendChild(buildCoutureCalPlaque(targetMonth, weekdays, invitedEvents, calFooter, onSelectEvent));
    stageEl.classList.add('landed');
    sectionEl.classList.add('revealed-date');

    const triggerReveal = () => {
      const tid = setTimeout(() => {
        if (destroyed) return;
        measureFx();
        spawnParticles();
      }, 160);
      timers.push(tid);
    };

    if (viewportEl && 'IntersectionObserver' in window) {
      flipObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !startedOnce) {
              startedOnce = true;
              flipObs.disconnect();
              triggerReveal();
            }
          });
        },
        { root: viewportEl, threshold: 0.2 }
      );
      flipObs.observe(stageEl);
    } else {
      startedOnce = true;
      triggerReveal();
    }

    window.addEventListener('resize', measureFx);

    const onCvStateChange = (event) => {
      if (event.skipped) {
        fx.running = false;
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    };
    sectionEl.addEventListener('contentvisibilityautostatechange', onCvStateChange);

    flipController = {
      setTheme(themeKey) {
        currentTheme = themeKey;
        palette = (CANVAS_THEME_PALETTES[themeKey] || CANVAS_THEME_PALETTES.royal).embers;
      },
      destroy() {
        destroyed = true;
        activeFlipRun++;
        clearAllTimers();
        if (flipObs) flipObs.disconnect();
        if (rafId) cancelAnimationFrame(rafId);
        sectionEl.removeEventListener('contentvisibilityautostatechange', onCvStateChange);
        window.removeEventListener('resize', measureFx);
      }
    };
  }

  function buildCalArchSeam(topFill = 'var(--theme-cal-deep, #071226)', bottomFill = '#faf4e8') {
    return el('div', { className: 'cal-arch-seam', style: { background: topFill }, 'aria-hidden': 'true' }, [
      svgEl(
        'svg',
        {
          viewBox: '0 0 1000 44',
          preserveAspectRatio: 'none'
        },
        [
          svgEl('rect', { class: 'seam-top-fill', x: 0, y: 0, width: 1000, height: 44, fill: topFill }),
          svgEl('path', {
            d: 'M-5,44 L-5,34 Q180,32 320,20 Q435,8 500,2 Q565,8 680,20 Q820,32 1005,34 L1005,45 Z',
            fill: bottomFill
          }),
          svgEl('path', {
            d: 'M-5,33 Q180,31 320,19 Q435,7 500,1 Q565,7 680,19 Q820,31 1005,33',
            fill: 'none',
            stroke: '#d8b464',
            'stroke-width': '1.6',
            opacity: '0.88'
          })
        ]
      )
    ]);
  }

  function buildHeroMehrabSvg() {
    return svgEl(
      'svg',
      {
        class: 'hero-mehrab-svg',
        viewBox: '0 0 360 660',
        preserveAspectRatio: 'none',
        fill: 'none',
        'aria-hidden': 'true'
      },
      [
        svgEl('defs', {}, [
          svgEl('linearGradient', { id: 'mehrabGoldGrad', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
            svgEl('stop', { offset: '0%', 'stop-color': '#fff6d4', 'stop-opacity': '0.92' }),
            svgEl('stop', { offset: '50%', 'stop-color': '#d8b15d', 'stop-opacity': '0.68' }),
            svgEl('stop', { offset: '100%', 'stop-color': '#f7e5b4', 'stop-opacity': '0.88' })
          ])
        ]),
        svgEl('path', {
          class: 'mehrab-stroke',
          d: 'M14 646 L14 146 C14 106, 40 84, 70 72 C106 58, 146 38, 180 14 C214 38, 254 58, 290 72 C320 84, 346 106, 346 146 L346 646 Z',
          stroke: 'url(#mehrabGoldGrad)',
          'stroke-width': '1.25'
        }),
        svgEl('path', {
          class: 'mehrab-stroke inner',
          d: 'M22 638 L22 150 C22 114, 46 93, 76 81 C110 68, 148 48, 180 25 C212 48, 250 68, 284 81 C314 93, 338 114, 338 150 L338 638 Z',
          stroke: 'url(#mehrabGoldGrad)',
          'stroke-width': '0.65',
          'stroke-opacity': '0.58'
        }),
        svgEl('polygon', {
          class: 'mehrab-star',
          points: '180,6 184,12 180,18 176,12',
          fill: '#fff5cf'
        })
      ]
    );
  }

  function buildHeroCrestSvg() {
    return svgEl(
      'svg',
      {
        class: 'hero-crest-svg',
        viewBox: '0 0 220 44',
        fill: 'none',
        'aria-hidden': 'true'
      },
      [
        svgEl('defs', {}, [
          svgEl('linearGradient', { id: 'heroCrestGold', x1: '0%', y1: '0%', x2: '100%', y2: '0%' }, [
            svgEl('stop', { offset: '0%', 'stop-color': '#e4ce9e', 'stop-opacity': '0.1' }),
            svgEl('stop', { offset: '26%', 'stop-color': '#f5dfa2', 'stop-opacity': '0.95' }),
            svgEl('stop', { offset: '50%', 'stop-color': '#fff7dc', 'stop-opacity': '1' }),
            svgEl('stop', { offset: '74%', 'stop-color': '#f5dfa2', 'stop-opacity': '0.95' }),
            svgEl('stop', { offset: '100%', 'stop-color': '#e4ce9e', 'stop-opacity': '0.1' })
          ])
        ]),
        // Symmetrical Mughal filigree wings
        svgEl('path', {
          class: 'crest-path',
          d: 'M12 29 C38 29, 54 20, 74 22 C86 23, 94 29, 102 29',
          stroke: 'url(#heroCrestGold)',
          'stroke-width': '1.2',
          'stroke-linecap': 'round'
        }),
        svgEl('path', {
          class: 'crest-path',
          d: 'M208 29 C182 29, 166 20, 146 22 C134 23, 126 29, 118 29',
          stroke: 'url(#heroCrestGold)',
          'stroke-width': '1.2',
          'stroke-linecap': 'round'
        }),
        // Graceful inner petal arch
        svgEl('path', {
          class: 'crest-path slow',
          d: 'M78 29 C86 15, 100 10, 110 5 C120 10, 134 15, 142 29',
          stroke: 'url(#heroCrestGold)',
          'stroke-width': '1.25',
          'stroke-linecap': 'round'
        }),
        // Delicate central lotus petals
        svgEl('path', {
          class: 'crest-path slow',
          d: 'M98 28 C100 19, 106 15, 110 11 C114 15, 120 19, 122 28',
          stroke: 'url(#heroCrestGold)',
          'stroke-width': '1',
          'stroke-linecap': 'round'
        }),
        // Glowing crown jewel & pearls
        svgEl('polygon', {
          class: 'crest-jewel',
          points: '110,16 114.5,22 110,28 105.5,22',
          fill: '#fce9b6',
          stroke: '#fff9e6',
          'stroke-width': '0.7'
        }),
        svgEl('circle', { class: 'crest-jewel', cx: '110', cy: '5', r: '1.8', fill: '#fff6d6' }),
        svgEl('circle', { class: 'crest-jewel', cx: '66', cy: '22', r: '1.4', fill: '#f2d388' }),
        svgEl('circle', { class: 'crest-jewel', cx: '154', cy: '22', r: '1.4', fill: '#f2d388' }),
        svgEl('circle', { class: 'crest-jewel', cx: '38', cy: '26', r: '1.1', fill: '#e4ce9e' }),
        svgEl('circle', { class: 'crest-jewel', cx: '182', cy: '26', r: '1.1', fill: '#e4ce9e' })
      ]
    );
  }

  function buildHeroLightingLayer() {
    const glowPoints = [
      // 3 left wall niche diyas
      { cls: 'diya-glow d1', left: '7.5%', top: '44.5%' },
      { cls: 'diya-glow d2', left: '7.5%', top: '52%' },
      { cls: 'diya-glow d3', left: '7.5%', top: '59.2%' },
      // 3 right wall niche diyas
      { cls: 'diya-glow d4', left: '92.5%', top: '44.5%' },
      { cls: 'diya-glow d5', left: '92.5%', top: '52%' },
      { cls: 'diya-glow d6', left: '92.5%', top: '59.2%' },
      // 3 central courtyard hanging lanterns
      { cls: 'lantern-glow l1', left: '50%', top: '41%' },
      { cls: 'lantern-glow l2', left: '42.5%', top: '46.5%' },
      { cls: 'lantern-glow l3', left: '57.5%', top: '46.5%' }
    ];

    return el('div', { className: 'hero-ambient-lights', 'aria-hidden': 'true' }, [
      el('div', { className: 'hero-arch-rays' }),
      ...glowPoints.map((pt) =>
        el('span', {
          className: pt.cls,
          style: { left: pt.left, top: pt.top }
        })
      )
    ]);
  }

  // Royal Palace 3D Split-Door Reveal & Lightweight 2D Courtyard Atmosphere
  let doorController = null;
  function initPalaceDoors(entranceEl, triggerBtn, fxCanvas, initialTheme) {
    if (doorController) doorController.destroy();

    let currentCanvas = fxCanvas;
    let currentTheme = initialTheme;
    let activePalette = CANVAS_THEME_PALETTES[currentTheme] || CANVAS_THEME_PALETTES.royal;
    let goldPalette = activePalette.embers;
    let petalPalette = activePalette.petals;
    let ctx = currentCanvas.getContext('2d');
    let cachedRect = null;
    const sim = {
      w: 0,
      h: 0,
      dpr: Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.5),
      particles: [],
      petals: [],
      ripples: [],
      stars: [],
      shootingStar: null,
      shootCooldown: 5 + Math.random() * 5,
      ambientTimer: 0,
      petalTimer: 0,
      streamActive: false,
      inView: true,
      destroyed: false,
      tPrev: performance.now(),
      tAbs: 0,
      targetPx: 0,
      targetPy: 0,
      curPx: 0,
      curPy: 0
    };

    let rafId = null;
    let fallbackTimer = null;
    let climaxTimer = null;
    let visObs = null;
    let climaxTriggered = false;
    let revealedTriggered = state.isRevealed;

    function initStars() {
      sim.stars = [];
      const count = 28;
      for (let i = 0; i < count; i++) {
        sim.stars.push({
          x: Math.random() * (sim.w || 390),
          y: Math.random() * (sim.h || 780) * 0.115,
          r: 0.55 + Math.random() * 1.15,
          phase: Math.random() * Math.PI * 2,
          speed: 1.4 + Math.random() * 2.6,
          bright: Math.random() > 0.72
        });
      }
    }

    function measure() {
      cachedRect = entranceEl.getBoundingClientRect();
      sim.w = cachedRect.width || entranceEl.clientWidth || 360;
      sim.h = cachedRect.height || entranceEl.clientHeight || 720;
      if (!ctx) return;
      sim.dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.25 : 1.5);
      currentCanvas.width = sim.w * sim.dpr;
      currentCanvas.height = sim.h * sim.dpr;
      initStars();
    }

    function spawnGoldenParticle(x, y, speedScale = 1, burst = false) {
      sim.particles.push({
        x,
        y,
        vx: (Math.random() - 0.5) * (burst ? 62 : 22) * speedScale,
        vy: burst ? -(22 + Math.random() * 52) * speedScale : -(10 + Math.random() * 24) * speedScale,
        r: (burst ? 1.1 : 0.85) + Math.random() * 1.9,
        life: 0,
        ttl: (burst ? 1.6 : 2.6) + Math.random() * 2.4,
        c: goldPalette[Math.floor(Math.random() * goldPalette.length)],
        twinklePhase: Math.random() * Math.PI * 2,
        sparkle: Math.random() > 0.68
      });
    }

    function spawnPetal(startY = null, burst = false) {
      const col = petalPalette[Math.floor(Math.random() * petalPalette.length)];
      const fromCenter = burst;
      sim.petals.push({
        x: fromCenter ? sim.w * (0.34 + Math.random() * 0.32) : Math.random() * sim.w,
        y: startY !== null ? startY : -12 - Math.random() * 24,
        vx: fromCenter ? (Math.random() - 0.5) * 44 : (Math.random() - 0.5) * 14,
        vy: fromCenter ? 14 + Math.random() * 24 : 18 + Math.random() * 20,
        rx: 2.8 + Math.random() * 2.4,
        ry: 1.5 + Math.random() * 1.4,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 1.8,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 12 + Math.random() * 18,
        flipPhase: Math.random() * Math.PI * 2,
        flipSpeed: 1.8 + Math.random() * 2.1,
        life: 0,
        ttl: 6.5 + Math.random() * 4.5,
        fill: col.fill,
        edge: col.edge
      });
    }

    function spawnRipple(x, y, maxR = 140, ttl = 0.95) {
      sim.ripples.push({
        x,
        y,
        r: 8,
        maxR,
        life: 0,
        ttl
      });
    }

    function triggerClimax() {
      if (climaxTriggered || revealedTriggered) return;
      climaxTriggered = true;
      entranceEl.classList.add('climax');
      if (prefersReducedMotion()) return;
      for (let i = 0; i < 24; i++) {
        spawnGoldenParticle(
          sim.w * 0.5 + (Math.random() - 0.5) * 86,
          sim.h * (0.28 + Math.random() * 0.42),
          1.25,
          true
        );
      }
      for (let i = 0; i < 6; i++) {
        spawnPetal(sim.h * (0.22 + Math.random() * 0.34), true);
      }
    }

    measure();
    if (!prefersReducedMotion()) {
      for (let i = 0; i < 16; i++) {
        spawnGoldenParticle(Math.random() * sim.w, Math.random() * sim.h, 0.35);
      }
      for (let i = 0; i < (state.isRevealed ? 8 : 4); i++) {
        spawnPetal(Math.random() * sim.h * 0.78, false);
      }
    }

    function completeDoorReveal() {
      if (revealedTriggered) return;
      revealedTriggered = true;
      if (fallbackTimer) {
        clearTimeout(fallbackTimer);
        fallbackTimer = null;
      }
      if (climaxTimer) {
        clearTimeout(climaxTimer);
        climaxTimer = null;
      }

      state.doorsOpen = true;
      state.isAwake = true;
      state.isRevealed = true;
      entranceEl.classList.remove('climax');
      entranceEl.classList.add('awake', 'doors-open', 'revealed');
      document.querySelector('.card')?.classList.add('revealed');
      document.querySelectorAll('.card [data-locked-until-reveal]').forEach((node) => {
        node.removeAttribute('inert');
      });
      if (viewportEl) viewportEl.style.overflowY = 'auto';
      triggerIgniteAudio();
      updateControlsUI();
      revealVisibleFadeNodes();
      requestAnimationFrame(revealVisibleFadeNodes);

      if (!prefersReducedMotion()) {
        for (let i = 0; i < 34; i++) {
          spawnGoldenParticle(
            sim.w * 0.5 + (Math.random() - 0.5) * 74,
            sim.h * (0.34 + Math.random() * 0.34),
            0.95,
            true
          );
        }
        for (let i = 0; i < 10; i++) {
          spawnPetal(sim.h * (0.24 + Math.random() * 0.28), true);
        }
      }

      setTimeout(() => {
        sim.streamActive = false;
      }, 2400);
      runIdleDeferredPrefetch();
    }

    function openDoors(tapEvent) {
      if (state.isOpening) return;
      state.isOpening = true;
      entranceEl.classList.add('opening');
      triggerBtn.disabled = true;
      triggerHaptic([16, 40, 22]);
      playRoyalDoorChime();
      unlockAudioOnTap();

      const rect = entranceEl.getBoundingClientRect();
      const hasCoords = tapEvent && typeof tapEvent.clientX === 'number' && (tapEvent.clientX !== 0 || tapEvent.clientY !== 0);
      const tapX = hasCoords ? tapEvent.clientX - rect.left : sim.w * 0.5;
      const tapY = hasCoords ? tapEvent.clientY - rect.top : sim.h * 0.47;

      // Act 1: Tactile wax seal break — twin golden shockwave ripples + radiant ember & petal burst
      if (!prefersReducedMotion()) {
        sim.streamActive = true;
        const sealX = sim.w * 0.5;
        const sealY = sim.h * 0.485;
        spawnRipple(sealX, sealY, Math.max(sim.w, sim.h) * 0.42, 0.92);
        setTimeout(() => {
          if (!sim.destroyed) spawnRipple(sealX, sealY, Math.max(sim.w, sim.h) * 0.58, 1.15);
        }, 140);
        for (let i = 0; i < 32; i++) {
          spawnGoldenParticle(sealX + (Math.random() - 0.5) * 32, sealY + (Math.random() - 0.5) * 32, 1.35, true);
        }
        for (let i = 0; i < 24; i++) {
          spawnGoldenParticle(
            sim.w * (0.18 + Math.random() * 0.64),
            sim.h * (0.2 + Math.random() * 0.58),
            0.95,
            true
          );
        }
        for (let i = 0; i < 8; i++) {
          spawnPetal(sim.h * (0.2 + Math.random() * 0.34), true);
        }
      }

      // Act 2–4: 3D flap unfold -> physical card rises out of pocket -> gilded arrival bloom
      const reduced = prefersReducedMotion();
      climaxTimer = setTimeout(triggerClimax, reduced ? 100 : 880);
      fallbackTimer = setTimeout(completeDoorReveal, reduced ? 320 : 1820);
    }

    function startLoop() {
      if (sim.destroyed || rafId) return;
      sim.tPrev = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    function tick(now) {
      rafId = null;
      if (sim.destroyed || !sim.inView) return;

      const dt = Math.min((now - sim.tPrev) / 1000, 0.05) || 0.016;
      sim.tPrev = now;
      sim.tAbs += dt;

      // Smooth subtle 3D parallax easing
      sim.curPx += (sim.targetPx - sim.curPx) * Math.min(1, dt * 4.5);
      sim.curPy += (sim.targetPy - sim.curPy) * Math.min(1, dt * 4.5);
      entranceEl.style.setProperty('--px', sim.curPx.toFixed(4));
      entranceEl.style.setProperty('--py', sim.curPy.toFixed(4));

      if (ctx) {
        // Ambient fireflies & sparks
        sim.ambientTimer += dt;
        if (sim.streamActive && sim.ambientTimer > 0.08) {
          sim.ambientTimer = 0;
          if (sim.particles.length < 56) {
            spawnGoldenParticle(
              sim.w * (0.22 + Math.random() * 0.56),
              sim.h * (0.28 + Math.random() * 0.58),
              0.75
            );
          }
        } else if (sim.ambientTimer > (state.isRevealed ? 0.26 : 0.38)) {
          sim.ambientTimer = 0;
          if (sim.particles.length < (state.isRevealed ? 26 : 18)) {
            spawnGoldenParticle(
              sim.w * (0.08 + Math.random() * 0.84),
              sim.h * (0.3 + Math.random() * 0.65),
              0.35
            );
          }
        }

        // Gentle falling marigold & jasmine petals (sparse before tap, lush once revealed)
        sim.petalTimer += dt;
        const petalInterval = state.isRevealed ? 0.95 : 2.1;
        const maxPetals = state.isRevealed ? 13 : 5;
        if (sim.petalTimer > petalInterval && sim.petals.length < maxPetals) {
          sim.petalTimer = 0;
          spawnPetal();
        }

        if (state.isRevealed) {
          // Occasional subtle shooting star in top night sky
          if (!sim.shootingStar) {
            sim.shootCooldown -= dt;
            if (sim.shootCooldown <= 0) {
              sim.shootCooldown = 8.5 + Math.random() * 7;
              sim.shootingStar = {
                x: sim.w * (0.12 + Math.random() * 0.48),
                y: sim.h * (0.015 + Math.random() * 0.045),
                vx: 145 + Math.random() * 65,
                vy: 28 + Math.random() * 20,
                life: 0,
                ttl: 0.72
              };
            }
          }
        }

        ctx.setTransform(sim.dpr, 0, 0, sim.dpr, 0, 0);
        ctx.clearRect(0, 0, sim.w, sim.h);

        // 1. Twinkling Night Sky Stars (when revealed)
        if (state.isRevealed) {
          for (let i = 0; i < sim.stars.length; i++) {
            const s = sim.stars[i];
            const tw = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(sim.tAbs * s.speed + s.phase));
            ctx.globalAlpha = tw * (s.bright ? 0.9 : 0.6);
            ctx.fillStyle = s.bright ? '#FFF8DF' : '#E7D8B6';
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
            if (s.bright && tw > 0.78) {
              ctx.globalAlpha = (tw - 0.78) * 2.2;
              ctx.strokeStyle = '#FFF6D6';
              ctx.lineWidth = 0.65;
              const arm = s.r * 3.4;
              ctx.beginPath();
              ctx.moveTo(s.x - arm, s.y);
              ctx.lineTo(s.x + arm, s.y);
              ctx.moveTo(s.x, s.y - arm);
              ctx.lineTo(s.x, s.y + arm);
              ctx.stroke();
            }
          }

          // Shooting star
          if (sim.shootingStar) {
            const st = sim.shootingStar;
            st.life += dt;
            st.x += st.vx * dt;
            st.y += st.vy * dt;
            if (st.life >= st.ttl) {
              sim.shootingStar = null;
            } else {
              const env = Math.sin((st.life / st.ttl) * Math.PI);
              const grad = ctx.createLinearGradient(st.x, st.y, st.x - st.vx * 0.24, st.y - st.vy * 0.24);
              grad.addColorStop(0, `rgba(255, 248, 222, ${0.85 * env})`);
              grad.addColorStop(1, 'rgba(255, 248, 222, 0)');
              ctx.globalAlpha = 1;
              ctx.strokeStyle = grad;
              ctx.lineWidth = 1.4;
              ctx.beginPath();
              ctx.moveTo(st.x, st.y);
              ctx.lineTo(st.x - st.vx * 0.24, st.y - st.vy * 0.24);
              ctx.stroke();
            }
          }
        }

        // 2. Soft Marigold & Jasmine Petals (active both over closed doors & open courtyard)
        for (let i = sim.petals.length - 1; i >= 0; i--) {
          const pt = sim.petals[i];
          pt.life += dt;
          pt.x += (pt.vx + Math.sin(sim.tAbs * 1.45 + pt.swayPhase) * pt.swayAmp) * dt;
          pt.y += pt.vy * dt;
          pt.rot += pt.vRot * dt;
          if (pt.life >= pt.ttl || pt.y > sim.h + 20) {
            sim.petals.splice(i, 1);
            continue;
          }
          const pRatio = pt.life / pt.ttl;
          const env = pRatio < 0.12 ? pRatio / 0.12 : pRatio > 0.8 ? (1 - pRatio) / 0.2 : 1;
          const flipScale = 0.35 + 0.65 * Math.abs(Math.cos(sim.tAbs * pt.flipSpeed + pt.flipPhase));

          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.scale(1, flipScale);
          ctx.globalAlpha = env * (state.isRevealed ? 0.68 : 0.52);
          ctx.fillStyle = pt.fill;
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.rx, pt.ry, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = env * 0.35;
          ctx.strokeStyle = pt.edge;
          ctx.lineWidth = 0.5;
          ctx.stroke();
          ctx.restore();
        }

        // 2.5 Expanding Golden Tap & Climax Shockwave Ripples
        for (let i = sim.ripples.length - 1; i >= 0; i--) {
          const rp = sim.ripples[i];
          rp.life += dt;
          if (rp.life >= rp.ttl) {
            sim.ripples.splice(i, 1);
            continue;
          }
          const prog = rp.life / rp.ttl;
          const eased = 1 - Math.pow(1 - prog, 3);
          const rad = 10 + (rp.maxR - 10) * eased;
          const alpha = (1 - prog) * 0.72;

          ctx.globalAlpha = alpha * 0.4;
          ctx.strokeStyle = '#F7DC94';
          ctx.lineWidth = 5 * (1 - prog) + 1;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rad, 0, Math.PI * 2);
          ctx.stroke();

          ctx.globalAlpha = alpha;
          ctx.strokeStyle = '#FFF7DE';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rad, 0, Math.PI * 2);
          ctx.stroke();
        }

        // 3. Golden Fireflies & Warm Embers
        for (let i = sim.particles.length - 1; i >= 0; i--) {
          const p = sim.particles[i];
          p.life += dt;
          p.x += p.vx * dt + Math.sin(sim.tAbs * 2.1 + p.twinklePhase) * 6.5 * dt;
          p.y += p.vy * dt;
          if (p.life >= p.ttl) {
            sim.particles.splice(i, 1);
            continue;
          }
          const progress = p.life / p.ttl;
          const envelope = Math.sin(progress * Math.PI);
          const twinkle = 0.6 + 0.4 * Math.sin(sim.tAbs * 5.2 + p.twinklePhase);
          const alpha = envelope * twinkle * 0.82;

          ctx.globalAlpha = alpha * 0.32;
          ctx.fillStyle = p.c;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 2.8, 0, Math.PI * 2);
          ctx.fill();

          ctx.globalAlpha = alpha;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();

          if (p.sparkle && twinkle > 0.86) {
            ctx.globalAlpha = alpha * 0.7;
            ctx.strokeStyle = '#FFF9E2';
            ctx.lineWidth = 0.6;
            const d = p.r * 3.2;
            ctx.beginPath();
            ctx.moveTo(p.x - d, p.y);
            ctx.lineTo(p.x + d, p.y);
            ctx.moveTo(p.x, p.y - d);
            ctx.lineTo(p.x, p.y + d);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(tick);
    }

    const onTriggerClick = (e) => openDoors(e);
    const onTriggerKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDoors(null);
      }
    };

    let lastTrailTs = 0;
    const onPointerMove = (e) => {
      const rect = cachedRect || entranceEl.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2));
      sim.targetPx = nx;
      sim.targetPy = ny;

      if (prefersReducedMotion()) return;
      const now = performance.now();
      if (now - lastTrailTs > 110 && sim.particles.length < 44) {
        lastTrailTs = now;
        spawnGoldenParticle(e.clientX - rect.left, e.clientY - rect.top, state.isRevealed ? 0.45 : 0.32);
      }
    };

    const onPointerLeave = () => {
      sim.targetPx = 0;
      sim.targetPy = 0;
    };

    const onCourtyardTap = (e) => {
      if (!state.isRevealed || prefersReducedMotion()) return;
      if (e.target && e.target.closest && e.target.closest('button')) return;
      const rect = cachedRect || entranceEl.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      for (let i = 0; i < 8; i++) {
        spawnGoldenParticle(x + (Math.random() - 0.5) * 14, y + (Math.random() - 0.5) * 14, 0.7, true);
      }
    };

    triggerBtn.addEventListener('click', onTriggerClick);
    triggerBtn.addEventListener('keydown', onTriggerKeyDown);
    entranceEl.addEventListener('pointermove', onPointerMove, { passive: true });
    entranceEl.addEventListener('pointerleave', onPointerLeave);
    entranceEl.addEventListener('click', onCourtyardTap);
    window.addEventListener('resize', measure);

    if (viewportEl && 'IntersectionObserver' in window) {
      visObs = new IntersectionObserver(
        (entries) => {
          const visible = entries.some((entry) => entry.isIntersecting);
          sim.inView = visible;
          if (visible) startLoop();
          else if (rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        },
        { root: viewportEl, threshold: 0.02 }
      );
      visObs.observe(entranceEl);
    }

    const onDocVisibility = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else if (sim.inView) {
        startLoop();
      }
    };

    document.addEventListener('visibilitychange', onDocVisibility);
    if (!prefersReducedMotion()) startLoop();

    doorController = {
      setTheme(themeKey) {
        currentTheme = themeKey;
        activePalette = CANVAS_THEME_PALETTES[themeKey] || CANVAS_THEME_PALETTES.royal;
        goldPalette = activePalette.embers;
        petalPalette = activePalette.petals;
      },
      destroy() {
        sim.destroyed = true;
        if (rafId) cancelAnimationFrame(rafId);
        if (fallbackTimer) clearTimeout(fallbackTimer);
        if (climaxTimer) clearTimeout(climaxTimer);
        if (visObs) visObs.disconnect();
        document.removeEventListener('visibilitychange', onDocVisibility);
        entranceEl.removeEventListener('pointermove', onPointerMove);
        entranceEl.removeEventListener('pointerleave', onPointerLeave);
        entranceEl.removeEventListener('click', onCourtyardTap);
        window.removeEventListener('resize', measure);
      }
    };
  }

  function renderPrivateGate(root) {
    if (doorController) {
      doorController.destroy();
      doorController = null;
    }
    if (flipController) {
      flipController.destroy();
      flipController = null;
    }
    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }

    const codeInput = el('input', {
      type: 'text',
      className: 'gate-code-input',
      placeholder: 'Invitation code',
      autocomplete: 'off',
      autocapitalize: 'none',
      spellcheck: 'false',
      maxlength: '12',
      'aria-label': 'Enter your private invitation code'
    });
    const errorNote = el('p', { className: 'gate-error', 'aria-live': 'polite' });

    const submitCode = (e) => {
      if (e) e.preventDefault();
      const val = (codeInput.value || '').trim().toLowerCase();
      if (val && Object.prototype.hasOwnProperty.call(PRIVATE_INVITES, val)) {
        state.inviteCode = val;
        state.isOpening = false;
        state.isAwake = false;
        state.doorsOpen = false;
        state.isRevealed = false;
        state.eveningTab = 0;
        state.venueTab = 0;
        try {
          const basePath = window.location.pathname.replace(/\/i\/[^/]+\/?$/, '').replace(/\/(baraat|mehndi|walima|all|full)\/?$/, '');
          const nextUrl = `${basePath === '/' ? '' : basePath}/i/${val}`;
          window.history.pushState({}, '', nextUrl);
        } catch {}
        renderCardContent();
        scheduleBackgroundWarmup();
      } else {
        errorNote.textContent = 'Please check the private link or code shared by the family.';
        codeInput.classList.remove('shake');
        void codeInput.offsetWidth;
        codeInput.classList.add('shake');
      }
    };

    const formEl = el('form', { className: 'gate-form', onSubmit: submitCode }, [
      codeInput,
      el('button', { type: 'submit', className: 'gate-submit-btn', textContent: 'Open Invitation' })
    ]);

    const gateSection = el('section', { className: 'private-gate-section' }, [
      el('img', {
        className: 'private-gate-bg',
        src: ASSETS.nightSoft,
        alt: '',
        'aria-hidden': 'true',
        loading: 'eager'
      }),
      el('div', { className: 'private-gate-card' }, [
        el('span', { className: 'ec-corner tl', 'aria-hidden': 'true' }),
        el('span', { className: 'ec-corner tr', 'aria-hidden': 'true' }),
        el('span', { className: 'ec-corner bl', 'aria-hidden': 'true' }),
        el('span', { className: 'ec-corner br', 'aria-hidden': 'true' }),
        el('div', { className: 'gate-crest-wrap' }, [buildHeroCrestSvg()]),
        el('p', { className: 'gate-kicker', textContent: 'PRIVATE WEDDING INVITATION' }),
        el('h1', { className: 'gate-names', textContent: 'HAFIZ TANVEER HUSSAIN FAMILY' }),
        el('div', { className: 'gate-sep', 'aria-hidden': 'true' }, [el('span'), el('i'), el('span')]),
        el('p', {
          className: 'gate-msg',
          textContent:
            'This royal celebration is by personal invitation. Please open the private link shared with you by the family, or enter your invitation code below.'
        }),
        formEl,
        errorNote
      ])
    ]);

    viewportEl = el('div', { className: 'demo-viewport', id: 'viewport' }, [gateSection]);

    const stage = el('div', { className: 'demo-stage' }, [
      el('div', { className: 'demo-device' }, [
        el('div', { className: 'demo-screen', id: 'screen' }, [viewportEl])
      ]),
      el('p', { className: 'demo-hint' }, [
        el('span', { className: 'hint-star', textContent: '✦', 'aria-hidden': 'true' }),
        el('b', { textContent: 'Hafiz Tanveer Hussain Family' }),
        ' \u00A0·\u00A0 Private Invitation',
        el('span', { className: 'hint-star', textContent: '✦', 'aria-hidden': 'true' })
      ])
    ]);

    root.innerHTML = '';
    root.appendChild(stage);
  }

  function renderCardContent() {
    const root = document.getElementById('root');
    if (!root) return;

    const cfg = getEventConfig(state.inviteCode);
    const isUr = state.lang === 'ur';
    document.documentElement.lang = isUr ? 'ur' : 'en';
    document.documentElement.dir = isUr ? 'rtl' : 'ltr';

    if (!cfg) {
      renderPrivateGate(root);
      return;
    }

    if (countdownTimer) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }

    // Floating audio + EN/اردو language controls
    const langBtn = el(
      'button',
      {
        type: 'button',
        className: `lang-btn${isUr ? ' lang-ur' : ''}`,
        'aria-label': isUr ? 'Switch to English' : 'Switch to Urdu',
        onClick: () => {
          triggerHaptic(10);
          const getSecScrollTop = (sec) => {
            if (!sec || !viewportEl) return 0;
            return sec.getBoundingClientRect().top - viewportEl.getBoundingClientRect().top + viewportEl.scrollTop;
          };
          const savedScroll = viewportEl ? viewportEl.scrollTop : 0;
          const oldMaxScroll = viewportEl ? Math.max(0, viewportEl.scrollHeight - viewportEl.clientHeight) : 0;
          const activeDockBefore = document.querySelector('.journey-dock-btn.active')?.getAttribute('data-target');
          const wasAtBottom =
            activeDockBefore === 'sec-dua' ||
            (viewportEl && oldMaxScroll > 40 && savedScroll >= oldMaxScroll - 64);
          let anchorId = null;
          let anchorOffset = 0;
          if (viewportEl && savedScroll > 40) {
            const secIds = ['sec-dates', 'sec-letter', 'sec-evenings', 'sec-dua'];
            const probeY = savedScroll + viewportEl.clientHeight * 0.4;
            for (let i = 0; i < secIds.length; i++) {
              const sec = document.getElementById(secIds[i]);
              if (sec) {
                const secTop = getSecScrollTop(sec);
                if (probeY >= secTop) {
                  anchorId = secIds[i];
                  anchorOffset = savedScroll - secTop;
                }
              }
            }
          }
          state.lang = state.lang === 'ur' ? 'en' : 'ur';
          renderCardContent();
          const restoreScrollAndReveal = () => {
            if (!viewportEl) return;
            if (savedScroll > 0) {
              const targetSec = anchorId ? document.getElementById(anchorId) : null;
              const maxScroll = Math.max(0, viewportEl.scrollHeight - viewportEl.clientHeight);
              const nextTop = wasAtBottom
                ? maxScroll
                : targetSec
                ? Math.max(0, Math.min(maxScroll, getSecScrollTop(targetSec) + anchorOffset))
                : Math.min(maxScroll, savedScroll);
              viewportEl.scrollTo({ top: nextTop, behavior: 'instant' });
            }
            if (state.isRevealed) {
              viewportEl.querySelectorAll('.fade-in-up').forEach((n) => n.classList.add('visible'));
            }
            viewportEl.dispatchEvent(new Event('scroll'));
          };
          restoreScrollAndReveal();
          requestAnimationFrame(restoreScrollAndReveal);
          if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => requestAnimationFrame(restoreScrollAndReveal)).catch(() => {});
          }
          showRoyalToast(state.lang === 'ur' ? 'اردو میں دعوت نامہ ✦' : 'Switched to English ✦');
        }
      },
      [el('span', { className: 'lang-text', textContent: isUr ? 'EN' : 'اردو' })]
    );

    const shareIconSvg = () =>
      svgEl(
        'svg',
        {
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': 2,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          class: 'share-icon',
          'aria-hidden': 'true'
        },
        [
          svgEl('circle', { cx: 18, cy: 5, r: 3 }),
          svgEl('circle', { cx: 6, cy: 12, r: 3 }),
          svgEl('circle', { cx: 18, cy: 19, r: 3 }),
          svgEl('line', { x1: 8.59, y1: 13.51, x2: 15.42, y2: 17.49 }),
          svgEl('line', { x1: 15.41, y1: 6.51, x2: 8.59, y2: 10.49 })
        ]
      );

    const shareBtn = el(
      'button',
      {
        type: 'button',
        className: 'share-ctrl-btn',
        'aria-label': isUr ? 'دعوت نامہ شیئر کریں' : 'Share invitation',
        title: isUr ? 'دعوت نامہ شیئر کریں' : 'Share invitation',
        onClick: () => shareInvitation(cfg, isUr)
      },
      [shareIconSvg()]
    );

    const audioBtn = el('button', {
      type: 'button',
      onClick: () => {
        triggerHaptic(10);
        toggleAudio();
      }
    });
    const floatingControls = el('div', { className: 'floating-controls' }, [langBtn, shareBtn, audioBtn]);
    controlsRefs = { wrapper: floatingControls, audioBtn, atelierAudioBtn: null };
    updateControlsUI();

    // Native <dialog closedby="any"> Royal RSVP Composer Modal
    let rsvpGuestCount = 2;
    let rsvpSelectedKeys = new Set(cfg.events.map((ev) => ev.key));
    const rsvpNameInput = el('input', {
      type: 'text',
      id: 'rsvp-guest-name',
      className: 'rsvp-input',
      value: state.guestName || '',
      autocomplete: 'name',
      placeholder: isUr ? 'اپنا نام یا خاندان کا نام لکھیں' : 'e.g. Mr & Mrs. Ahmed Khan',
      maxlength: '80'
    });
    const rsvpNoteInput = el('textarea', {
      id: 'rsvp-guest-note',
      className: 'rsvp-input rsvp-textarea',
      rows: '2',
      placeholder: isUr ? 'کوئی پیغام یا دعا (اختیاری)' : 'Add a warm note or dua (optional)',
      maxlength: '220'
    });
    const rsvpCountDisplay = el('span', { className: 'rsvp-count-val', textContent: String(rsvpGuestCount) });
    const updateGuestCount = (delta) => {
      rsvpGuestCount = Math.max(1, Math.min(10, rsvpGuestCount + delta));
      rsvpCountDisplay.textContent = String(rsvpGuestCount);
    };

    const rsvpCheckboxes = cfg.events.map((ev) => {
      const cbId = `rsvp-ev-${ev.key}`;
      const evLbl = isUr
        ? ev.key === 'mehndi'
          ? 'مہندی · ۳۰ جنوری'
          : ev.key === 'baraat'
          ? 'بارات · ۳۱ جنوری'
          : 'ولیمہ · ۱ فروری'
        : ev.label;
      const input = el('input', {
        type: 'checkbox',
        id: cbId,
        checked: true,
        onChange: () => {
          if (input.checked) rsvpSelectedKeys.add(ev.key);
          else rsvpSelectedKeys.delete(ev.key);
        }
      });
      return {
        key: ev.key,
        input,
        node: el('label', { className: 'rsvp-ev-chip', for: cbId, 'data-fn-theme': ev.key }, [
          input,
          el('span', { className: 'rsvp-ev-dot', 'aria-hidden': 'true' }),
          el('span', { textContent: evLbl })
        ])
      };
    });

    const rsvpDialog = el(
      'dialog',
      {
        className: 'rsvp-dialog',
        closedby: 'any',
        'aria-labelledby': 'rsvp-dialog-title',
        dir: isUr ? 'rtl' : 'ltr'
      },
      [
        el('div', { className: 'rsvp-dialog-card' }, [
          el('div', { className: 'rsvp-dialog-head' }, [
            el('div', {}, [
              el('p', {
                className: 'rsvp-dialog-kicker',
                textContent: isUr ? '✦ شرکت کی تصدیق ✦' : '✦ ROYAL RSVP ✦'
              }),
              el('h2', {
                id: 'rsvp-dialog-title',
                className: 'rsvp-dialog-title',
                textContent: isUr ? 'اپنی شرکت کی تصدیق فرمائیں' : 'Confirm Your Attendance'
              })
            ]),
            el('button', {
              type: 'button',
              className: 'rsvp-dialog-close',
              'aria-label': isUr ? 'بند کریں' : 'Close RSVP dialog',
              textContent: '×',
              onClick: () => rsvpDialog.close()
            })
          ]),
          el(
            'form',
            {
              className: 'rsvp-form',
              onSubmit: (e) => {
                e.preventDefault();
                const chosen = cfg.events.filter((ev) => rsvpSelectedKeys.has(ev.key));
                const evListText =
                  chosen.length > 0
                    ? chosen.map((ev) => ev.title).join(', ')
                    : cfg.events[state.eveningTab]?.title || 'Wedding Celebrations';
                const guestNm = rsvpNameInput.value.trim();
                const noteTxt = rsvpNoteInput.value.trim();
                const msg = isUr
                  ? `السلام علیکم! ${guestNm ? `${guestNm} کی جانب سے ` : ''}ہم ${rsvpGuestCount} افراد ${evListText} میں شرکت کی خوشی سے تصدیق کرتے ہیں۔${noteTxt ? `\nپیغام: ${noteTxt}` : ''}`
                  : `Assalam-o-Alaikum! ${guestNm ? `${guestNm} — ` : ''}We are delighted to confirm attendance for ${evListText} (${rsvpGuestCount} ${rsvpGuestCount === 1 ? 'Guest' : 'Guests'}).${noteTxt ? `\nNote: ${noteTxt}` : ''}`;
                const waUrl = `https://wa.me/923224868128?text=${encodeURIComponent(msg)}`;
                triggerHaptic(14);
                rsvpDialog.close();
                showRoyalToast(isUr ? 'واٹس ایپ کھل رہا ہے ✦' : 'Opening WhatsApp RSVP ✦');
                window.open(waUrl, '_blank', 'noopener,noreferrer');
              }
            },
            [
              el('div', { className: 'rsvp-field' }, [
                el('label', { className: 'rsvp-label', for: 'rsvp-guest-name', textContent: isUr ? 'آپ کا نام' : 'Your Name / Family' }),
                rsvpNameInput
              ]),
              cfg.events.length > 1
                ? el('fieldset', { className: 'rsvp-fieldset' }, [
                    el('legend', { className: 'rsvp-label', textContent: isUr ? 'جن تقریبات میں شرکت کریں گے' : 'Ceremonies Attending' }),
                    el('div', { className: 'rsvp-ev-grid' }, rsvpCheckboxes.map((c) => c.node))
                  ])
                : null,
              el('div', { className: 'rsvp-field rsvp-stepper-row' }, [
                el('span', { className: 'rsvp-label', id: 'rsvp-count-lbl', textContent: isUr ? 'مہمانوں کی تعداد' : 'Number of Guests' }),
                el('div', { className: 'rsvp-stepper', role: 'group', 'aria-labelledby': 'rsvp-count-lbl' }, [
                  el('button', {
                    type: 'button',
                    className: 'rsvp-step-btn',
                    'aria-label': isUr ? 'تعداد کم کریں' : 'Decrease guest count',
                    textContent: '−',
                    onClick: () => updateGuestCount(-1)
                  }),
                  rsvpCountDisplay,
                  el('button', {
                    type: 'button',
                    className: 'rsvp-step-btn',
                    'aria-label': isUr ? 'تعداد بڑھائیں' : 'Increase guest count',
                    textContent: '+',
                    onClick: () => updateGuestCount(1)
                  })
                ])
              ]),
              el('div', { className: 'rsvp-field' }, [
                el('label', { className: 'rsvp-label', for: 'rsvp-guest-note', textContent: isUr ? 'دعا یا پیغام (اختیاری)' : 'Warm Note or Dua (Optional)' }),
                rsvpNoteInput
              ]),
              el('button', { type: 'submit', className: 'rsvp-submit-wa' }, [
                el('span', { textContent: isUr ? 'واٹس ایپ پر تصدیق بھیجیں ✦' : 'Send Confirmation via WhatsApp ✦' })
              ])
            ]
          )
        ])
      ]
    );

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      rsvpDialog.addEventListener('click', (event) => {
        if (event.target !== rsvpDialog) return;
        const rect = rsvpDialog.getBoundingClientRect();
        const isInside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isInside) rsvpDialog.close();
      });
    }

    const openRsvpModal = (focusEventKey = null) => {
      if (focusEventKey && cfg.events.length > 1) {
        rsvpSelectedKeys = new Set(cfg.events.map((e) => e.key));
        rsvpCheckboxes.forEach((c) => {
          c.input.checked = true;
        });
      }
      try {
        if (typeof rsvpDialog.showModal === 'function') rsvpDialog.showModal();
      } catch {}
    };

    // 1. Entrance Section (Ultra-Detailed 3D High-Art Royal Silk & 24k Gold Filigree Envelope)
    const buildEnvelopePocketFiligreeSvg = () =>
      svgEl(
        'svg',
        {
          class: 'env-pocket-filigree-svg',
          viewBox: '0 0 360 660',
          preserveAspectRatio: 'none',
          fill: 'none',
          'aria-hidden': 'true'
        },
        [
          svgEl('defs', {}, [
            svgEl('linearGradient', { id: 'envGoldStroke', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
              svgEl('stop', { offset: '0%', 'stop-color': '#fff8dc' }),
              svgEl('stop', { offset: '42%', 'stop-color': '#e7c16a' }),
              svgEl('stop', { offset: '75%', 'stop-color': '#b9872d' }),
              svgEl('stop', { offset: '100%', 'stop-color': '#fff2c4' })
            ])
          ]),
          // Outer gilded couture frame
          svgEl('rect', { x: 10, y: 10, width: 340, height: 640, rx: 14, stroke: 'url(#envGoldStroke)', 'stroke-width': 1.4, 'stroke-opacity': 0.72 }),
          svgEl('rect', { x: 16, y: 16, width: 328, height: 628, rx: 10, stroke: 'url(#envGoldStroke)', 'stroke-width': 0.65, 'stroke-opacity': 0.48, 'stroke-dasharray': '4 3' }),
          // Diagonal envelope lower pocket fold lines (classic royal V-pocket)
          svgEl('path', { d: 'M0 640 L180 318 L360 640', stroke: 'url(#envGoldStroke)', 'stroke-width': 2.1, 'stroke-opacity': 0.85 }),
          svgEl('path', { d: 'M12 644 L180 330 L348 644', stroke: 'url(#envGoldStroke)', 'stroke-width': 0.85, 'stroke-opacity': 0.65, 'stroke-dasharray': '3 4' }),
          // Side wings gold edging
          svgEl('path', { d: 'M0 14 L180 318 L360 14', stroke: 'url(#envGoldStroke)', 'stroke-width': 1.1, 'stroke-opacity': 0.35 }),
          // Ornamental bottom crest flourish on lower pocket
          svgEl('path', { d: 'M116 492 C142 478, 162 468, 180 456 C198 468, 218 478, 244 492', stroke: 'url(#envGoldStroke)', 'stroke-width': 1.25, 'stroke-opacity': 0.76 }),
          svgEl('path', { d: 'M136 502 C154 492, 167 484, 180 476 C193 484, 206 492, 224 502', stroke: 'url(#envGoldStroke)', 'stroke-width': 0.75, 'stroke-opacity': 0.55 }),
          svgEl('polygon', { points: '180,446 186,455 180,464 174,455', fill: '#fae5ab', stroke: '#fff7db', 'stroke-width': 0.7 }),
          svgEl('circle', { cx: 146, cy: 480, r: 2, fill: '#f3d78c' }),
          svgEl('circle', { cx: 214, cy: 480, r: 2, fill: '#f3d78c' })
        ]
      );

    const buildEnvelopeFlapFiligreeSvg = () =>
      svgEl(
        'svg',
        {
          class: 'env-flap-filigree-svg',
          viewBox: '0 0 360 330',
          preserveAspectRatio: 'none',
          fill: 'none',
          'aria-hidden': 'true'
        },
        [
          svgEl('defs', {}, [
            svgEl('linearGradient', { id: 'flapGold', x1: '0%', y1: '0%', x2: '100%', y2: '100%' }, [
              svgEl('stop', { offset: '0%', 'stop-color': '#fff9df' }),
              svgEl('stop', { offset: '48%', 'stop-color': '#ecc872' }),
              svgEl('stop', { offset: '100%', 'stop-color': '#b07e26' })
            ])
          ]),
          // Rich braided gold V-edge border tracing the exact sculpted triangular flap
          svgEl('path', { d: 'M2 4 L180 322 L358 4', stroke: 'url(#flapGold)', 'stroke-width': 3.2 }),
          svgEl('path', { d: 'M16 10 L180 304 L344 10', stroke: 'url(#flapGold)', 'stroke-width': 1.15, 'stroke-opacity': 0.85 }),
          svgEl('path', { d: 'M27 14 L180 286 L333 14', stroke: 'url(#flapGold)', 'stroke-width': 0.8, 'stroke-opacity': 0.65, 'stroke-dasharray': '3 4' }),
          // Intricate gold Mughal scalloped floral accent above the seal apex
          svgEl('path', { d: 'M146 254 C158 264, 170 278, 180 292 C190 278, 202 264, 214 254', stroke: 'url(#flapGold)', 'stroke-width': 1.3 }),
          svgEl('circle', { cx: 94, cy: 158, r: 2.5, fill: '#fff3c6' }),
          svgEl('circle', { cx: 266, cy: 158, r: 2.5, fill: '#fff3c6' }),
          svgEl('circle', { cx: 132, cy: 226, r: 2.2, fill: '#f3d484' }),
          svgEl('circle', { cx: 228, cy: 226, r: 2.2, fill: '#f3d484' }),
          svgEl('polygon', { points: '180,298 186,308 180,318 174,308', fill: '#fff5ce' })
        ]
      );

    const buildWaxScallopSvg = () =>
      svgEl(
        'svg',
        {
          class: 'wax-scallop-svg',
          viewBox: '0 0 120 120',
          fill: 'none',
          'aria-hidden': 'true'
        },
        [
          svgEl('defs', {}, [
            svgEl('radialGradient', { id: 'waxRimGrad', cx: '34%', cy: '28%', r: '72%' }, [
              svgEl('stop', { offset: '0%', 'stop-color': '#fff4c8' }),
              svgEl('stop', { offset: '42%', 'stop-color': '#dfb04b' }),
              svgEl('stop', { offset: '78%', 'stop-color': '#9f6e1b' }),
              svgEl('stop', { offset: '100%', 'stop-color': '#5d3c09' })
            ])
          ]),
          svgEl('path', {
            d: 'M60 4 C68 4, 72 9, 79 11 C86 13, 93 11, 98 17 C103 23, 102 30, 106 37 C110 43, 116 48, 116 56 C116 64, 110 69, 107 76 C104 83, 106 91, 100 97 C94 103, 86 101, 79 105 C72 109, 68 116, 60 116 C52 116, 48 109, 41 105 C34 101, 26 103, 20 97 C14 91, 16 83, 13 76 C10 69, 4 64, 4 56 C4 48, 10 43, 14 37 C18 30, 17 23, 22 17 C27 11, 34 13, 41 11 C48 9, 52 4, 60 4 Z',
            fill: 'url(#waxRimGrad)',
            stroke: 'rgba(255,248,220,0.68)',
            'stroke-width': 1.2
          })
        ]
      );

    const doors3dEl = el(
      'div',
      { className: 'palace-doors-3d royal-envelope-3d', id: 'palaceDoors3D', 'aria-hidden': 'true' },
      [
        el('div', { className: 'env-cavity-glow', 'aria-hidden': 'true' }),
        // Matching royal sapphire-and-gold folded velvet pocket (slides gracefully downward off the real card!)
        el('div', { className: 'env-pocket-body' }, [
          el('div', { className: 'env-pocket-left-panel' }, [
            el('img', {
              className: 'env-silk-tex pocket-left',
              src: ASSETS.silk,
              alt: '',
              loading: 'eager',
              decoding: 'sync',
              fetchpriority: 'high',
              draggable: 'false'
            })
          ]),
          el('div', { className: 'env-pocket-right-panel' }, [
            el('img', {
              className: 'env-silk-tex pocket-right',
              src: ASSETS.silk,
              alt: '',
              loading: 'eager',
              decoding: 'sync',
              draggable: 'false'
            })
          ]),
          el('div', { className: 'env-pocket-bottom-panel' }, [
            el('img', {
              className: 'env-silk-tex pocket-bottom',
              src: ASSETS.silk,
              alt: '',
              loading: 'eager',
              decoding: 'sync',
              draggable: 'false'
            })
          ]),
          buildEnvelopePocketFiligreeSvg()
        ]),
        // Horizontal Braided 24k Gold Silk Sash (parts left & right when seal breaks!)
        el('div', { className: 'env-ribbon-band', 'aria-hidden': 'true' }, [
          el('span', { className: 'env-ribbon-half left' }),
          el('span', { className: 'env-ribbon-half right' })
        ]),
        // 3D Unfolding Top Triangular Matching Silk Flap with Brushed 24k Gold Foil Lining
        el('div', { className: 'env-flap-3d-wrap' }, [
          el('div', { className: 'env-flap-3d' }, [
            el('div', { className: 'env-flap-front' }, [
              el('img', {
                className: 'env-silk-tex flap-art',
                src: ASSETS.silk,
                alt: '',
                loading: 'eager',
                decoding: 'sync',
                fetchpriority: 'high',
                draggable: 'false'
              }),
              buildEnvelopeFlapFiligreeSvg()
            ]),
            el('div', { className: 'env-flap-back' })
          ]),
          el('div', { className: 'env-flap-light-leak', 'aria-hidden': 'true' })
        ])
      ]
    );

    const triggerBtn = el('button', {
      className: 'palace-doors-trigger',
      id: 'palaceDoors',
      type: 'button',
      'aria-label': isUr ? 'شاہی مہر کھولیں اور دعوت نامہ دیکھیں' : 'Break the royal wax seal and open the wedding envelope'
    });

    const doorSubUr =
      cfg.events.length === 1
        ? cfg.events[0].key === 'mehndi'
          ? 'تقریبِ مہندی · ۳۰ جنوری ۲۰۲۷'
          : cfg.events[0].key === 'baraat'
          ? 'تقریبِ بارات · ۳۱ جنوری ۲۰۲۷'
          : 'تقریبِ ولیمہ · ۱ فروری ۲۰۲۷'
        : 'تقریباتِ شادی · ۳۰ جنوری تا ۱ فروری ۲۰۲۷';

    const envCeremonySummary = cfg.events.map((ev) => {
      const shortLbl = isUr
        ? ev.key === 'mehndi'
          ? 'مہندی · ۳۰ جنوری'
          : ev.key === 'baraat'
          ? 'بارات · ۳۱ جنوری'
          : 'ولیمہ · ۱ فروری'
        : ev.key === 'mehndi'
        ? '30 Jan · Mehndi'
        : ev.key === 'baraat'
        ? '31 Jan · Baraat'
        : '1 Feb · Walima';
      return el('span', { className: `env-mini-ev ${ev.key}` }, [
        el('i', { className: 'env-mini-dot', 'aria-hidden': 'true' }),
        el('span', { textContent: shortLbl })
      ]);
    });

    const palaceStage = el('div', { className: 'palace-stage envelope-stage-ui', id: 'palaceStage' }, [
      el('div', { className: 'env-shimmer-sheen', 'aria-hidden': 'true' }),
      el('div', { className: 'doors-overlay-copy', 'aria-hidden': 'true' }, [
        el('div', { className: 'doors-header-block' }, [
          el('p', {
            className: 'doors-bismillah',
            lang: 'ar',
            dir: 'rtl',
            textContent: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ'
          }),
          el('div', { className: 'doors-brand-row', dir: 'ltr' }, [
            el('span', { className: 'doors-brand-line' }),
            el('span', { className: 'doors-brand-star', textContent: '✦' }),
            el('div', { className: 'doors-brand-top', textContent: cfg.hero.doorsBrand }),
            el('span', { className: 'doors-brand-star', textContent: '✦' }),
            el('span', { className: 'doors-brand-line right' })
          ]),
          el('span', {
            className: 'doors-brand-sub',
            textContent: isUr ? 'شاہی دعوت نامہ · ۲۰۲۷' : 'BY PERSONAL INVITATION · 2027'
          }),
          state.guestName
            ? el('div', { className: 'vip-guest-ribbon' }, [
                el('span', { className: 'vip-kicker', textContent: isUr ? 'خصوصی دعوت برائے' : 'SPECIALLY PREPARED FOR' }),
                el('span', { className: 'vip-name', textContent: state.guestName })
              ])
            : null
        ]),
        el('div', { className: 'doors-seal-wrap' }, [
          el('span', { className: 'seal-wave w1' }),
          el('span', { className: 'seal-wave w2' }),
          el('div', { className: 'env-seal-tassels', 'aria-hidden': 'true' }, [
            el('span', { className: 'tassel-cord left' }),
            el('span', { className: 'tassel-cord right' })
          ]),
          el('div', { className: 'doors-seal-medallion wax-sculpted' }, [
            buildWaxScallopSvg(),
            el('span', { className: 'seal-orbit' }),
            el('span', { className: 'seal-orbit-inner' }),
            el('span', { className: 'seal-monogram', dir: 'ltr' }, [
              el('span', { className: 'seal-letter', textContent: cfg.hero.seal1 || 'H' }),
              el('span', { className: 'seal-amp', textContent: '&' }),
              el('span', { className: 'seal-letter', textContent: cfg.hero.seal2 || 'J' })
            ]),
            el('span', { className: 'seal-caption', textContent: isUr ? 'کھولیں' : 'OPEN' })
          ])
        ]),
        el('div', { className: 'doors-prompt-box' }, [
          el('div', { className: 'env-address-cartouche' }, [
            el('span', { className: 'env-addr-kicker', textContent: isUr ? 'دعوتِ شرکت از' : 'HOSTED BY' }),
            el('p', {
              className: 'env-addr-family',
              textContent: isUr ? 'اہلِ خانہ حافظ تنویر حسین' : 'Hafiz Tanveer Hussain Family'
            }),
            el('div', { className: 'env-addr-events' }, envCeremonySummary),
            el('span', { className: 'env-addr-city', textContent: isUr ? 'لاہور · پاکستان' : 'LAHORE · PAKISTAN' })
          ]),
          el('span', { className: 'doors-prompt-cta' }, [
            el('span', { className: 'cta-star', textContent: '✦' }),
            el('span', { textContent: isUr ? 'مہر کھولیں اور دیکھیں' : cfg.hero.doorsPromptCta }),
            el('span', { className: 'cta-star', textContent: '✦' })
          ]),
          el('span', {
            className: 'doors-sound-hint',
            textContent: isUr ? '♪ بہتر تجربے کے لیے آواز آن رکھیں' : '♪ Tap anywhere · Best with sound'
          })
        ])
      ]),
      triggerBtn
    ]);

    const fxCanvas = el('canvas', {
      id: 'fx',
      'aria-hidden': 'true'
    });

    const toTitleCase = (s) =>
      String(s)
        .toLowerCase()
        .replace(/(^|\s)([a-z])/g, (m, sp, ch) => sp + ch.toUpperCase());
    const isDualCouple = String(cfg.hero.name1).includes(' & ') && String(cfg.hero.name2).includes(' & ');
    const buildCoupleLine = (pair, order) => {
      const [groom, bride] = String(pair).split(' & ');
      return el('h1', { className: `hero-royal-name couple-line ${order} h-item` }, [
        el('span', { className: 'couple-name', textContent: toTitleCase(groom) }),
        el('span', { className: 'couple-amp', textContent: '&' }),
        el('span', { className: 'couple-name', textContent: toTitleCase(bride) })
      ]);
    };

    const heroDateUr =
      cfg.events.length === 1
        ? cfg.events[0].key === 'mehndi'
          ? 'ہفتہ · ۳۰ جنوری ۲۰۲۷'
          : cfg.events[0].key === 'baraat'
          ? 'اتوار · ۳۱ جنوری ۲۰۲۷'
          : 'پیر · ۱ فروری ۲۰۲۷'
        : '۳۰ و ۳۱ جنوری · ۱ فروری ۲۰۲۷';

    const heroCityUr =
      cfg.events.length === 1
        ? `شام ۶:۰۰ تا ۹:۰۰ بجے · ${
            cfg.events[0].key === 'mehndi'
              ? 'کرسٹل میرج ہال، لاہور'
              : cfg.events[0].key === 'baraat'
              ? 'رحمت بینکوئٹ ہال، لاہور'
              : 'چشتی مارکی، لاہور'
          }`
        : 'شام ۶:۰۰ تا ۹:۰۰ بجے · لاہور';

    const dateText = isUr ? heroDateUr : cfg.hero.date;
    const dateLines = String(dateText).includes('\n')
      ? dateText.split('\n').map((line) => el('span', { className: 'hero-date-line', textContent: line }))
      : [dateText];

    const scrollCueBtn = el(
      'button',
      {
        type: 'button',
        className: 'scrollcue',
        'aria-label': isUr ? 'تاریخوں اور تفصیلات کی طرف جائیں' : 'Scroll to wedding dates',
        onClick: () => {
          const nextSection = document.querySelector('.save-date-section');
          if (nextSection && viewportEl) {
            viewportEl.scrollTo({ top: nextSection.offsetTop, behavior: 'smooth' });
            setTimeout(revealVisibleFadeNodes, 220);
          }
        }
      },
      [
        el('span', { className: 'scrollcue-label', textContent: isUr ? 'نیچے دیکھیں' : cfg.hero.scroll }),
        el('span', { className: 'scrollcue-track', 'aria-hidden': 'true' }, [
          el('i', { className: 'scrollcue-drop' })
        ]),
        el('span', { className: 'scrollcue-chevrons', 'aria-hidden': 'true' }, [
          el('b', { className: 'chev c1' }),
          el('b', { className: 'chev c2' })
        ])
      ]
    );

    const heroCalIconSvg = () =>
      svgEl(
        'svg',
        {
          class: 'hero-plaque-icon',
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': 1.8,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'aria-hidden': 'true'
        },
        [
          svgEl('rect', { x: 3, y: 4, width: 18, height: 18, rx: 2 }),
          svgEl('line', { x1: 16, y1: 2, x2: 16, y2: 6 }),
          svgEl('line', { x1: 8, y1: 2, x2: 8, y2: 6 }),
          svgEl('line', { x1: 3, y1: 10, x2: 21, y2: 10 })
        ]
      );

    const heroPinIconSvg = () =>
      svgEl(
        'svg',
        {
          class: 'hero-plaque-icon',
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': 1.8,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'aria-hidden': 'true'
        },
        [
          svgEl('path', { d: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' }),
          svgEl('circle', { cx: 12, cy: 10, r: 3 })
        ]
      );

    const heroCeremonyStrip = el(
      'div',
      { className: 'hero-ceremony-strip h-item', role: 'group', 'aria-label': isUr ? 'تقریبات پر جائیں' : 'Jump to ceremony' },
      cfg.events.map((ev, idx) => {
        const dayLbl = isUr
          ? ev.key === 'mehndi'
            ? '۳۰ جنوری'
            : ev.key === 'baraat'
            ? '۳۱ جنوری'
            : '۱ فروری'
          : ev.key === 'mehndi'
          ? '30 Jan'
          : ev.key === 'baraat'
          ? '31 Jan'
          : '1 Feb';
        const nameLbl = isUr
          ? ev.key === 'mehndi'
            ? 'مہندی'
            : ev.key === 'baraat'
            ? 'بارات'
            : 'ولیمہ'
          : ev.key === 'mehndi'
          ? 'Mehndi'
          : ev.key === 'baraat'
          ? 'Baraat'
          : 'Walima';
        return el(
          'button',
          {
            type: 'button',
            className: `hero-ceremony-pill ${ev.key}`,
            onClick: () => {
              if (typeof selectEveningTab === 'function') selectEveningTab(idx, false);
              const evSec = document.getElementById('sec-evenings');
              if (evSec && viewportEl) {
                evSec.querySelectorAll('.fade-in-up').forEach((n) => n.classList.add('visible'));
                viewportEl.scrollTo({ top: Math.max(0, getSecTop(evSec) - 6), behavior: 'smooth' });
                setTimeout(revealVisibleFadeNodes, 260);
              }
            }
          },
          [
            el('span', { className: 'hcp-dot', 'aria-hidden': 'true' }),
            el('span', { className: 'hcp-day', textContent: dayLbl }),
            el('span', { className: 'hcp-name', textContent: nameLbl })
          ]
        );
      })
    );

    const entranceEl = el(
      'section',
      {
        className: `entrance ${state.isOpening ? 'opening' : ''} ${state.isAwake ? 'awake' : ''} ${state.doorsOpen ? 'doors-open' : ''} ${state.isRevealed ? 'revealed' : ''}`,
        id: 'entrance'
      },
      [
        // Single unified physical invitation card nestled inside the envelope pocket!
        el('div', { className: 'hero-physical-card' }, [
          el('img', {
            className: 'night hero-arch-canvas',
            src: ASSETS.night,
            alt: 'Illuminated Royal Mughal Sapphire Archway',
            draggable: 'false',
            loading: 'eager',
            decoding: 'async',
            fetchpriority: 'high'
          }),
          el('div', { className: 'hero-hanging-lanterns', 'aria-hidden': 'true' }, [
            el('span', { className: 'hero-lantern-wrap left' }, [
              el('span', { className: 'hero-lantern-aura' }),
              el('img', { src: ASSETS.hanging, alt: '', loading: 'eager', decoding: 'async' })
            ]),
            el('span', { className: 'hero-lantern-wrap right' }, [
              el('span', { className: 'hero-lantern-aura' }),
              el('img', { src: ASSETS.hanging, alt: '', loading: 'eager', decoding: 'async' })
            ])
          ]),
          buildHeroMehrabSvg(),
          buildHeroLightingLayer(),
          el('div', { className: 'hero-vignette', 'aria-hidden': 'true' }),
          el('div', { className: 'hero' }, [
            el('div', { className: 'hero-sacred-header h-item' }, [
              el('p', {
                className: 'hero-bismillah',
                lang: 'ar',
                dir: 'rtl',
                textContent: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ'
              }),
              el('p', {
                className: 'hero-bismillah-sub',
                textContent: isUr
                  ? 'شروع اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے'
                  : 'In the name of Allah, the Most Gracious, the Most Merciful'
              })
            ]),
            el('div', { className: 'hero-crest-wrap h-item' }, [buildHeroCrestSvg()]),
            el('div', { className: 'hero-eyebrow-pill h-item' }, [
              el('span', { className: 'pill-star', textContent: '✦', 'aria-hidden': 'true' }),
              el('p', {
                className: 'hero-subtitle eyebrow',
                textContent: isUr ? 'شاہی دعوتِ شادی' : 'Royal Wedding Invitation'
              }),
              el('span', { className: 'pill-star', textContent: '✦', 'aria-hidden': 'true' })
            ]),
            el('div', { className: 'hero-royal-title family-proclamation' }, [
              el('span', {
                className: 'hero-family-kicker h-item',
                textContent: isUr ? 'مسٹر اینڈ مسز' : 'MR & MRS.'
              }),
              el('h1', {
                className: 'hero-royal-name family-name first h-item',
                textContent: isUr ? 'حافظ تنویر حسین' : 'Hafiz Tanveer Hussain'
              }),
              el('p', {
                className: 'hero-invite-bridge h-item',
                textContent: isUr
                  ? 'آپ کو اپنی عزیزہ کی شادی کی پُرمسرت تقریبات میں شرکت کی پُرخلوص دعوت دیتے ہیں'
                  : 'request the honour of your presence at the wedding of their beloved'
              }),
              el('div', { className: 'hero-union-ribbon h-item' }, [
                el('span', { className: 'union-side-txt', textContent: isUr ? 'دخترِ عزیز' : 'Daughter' }),
                el('span', { className: 'hero-weds-medallion' }, [
                  el('span', { className: 'hero-weds', textContent: isUr ? 'ہمراہ' : 'weds' })
                ]),
                el('span', { className: 'union-side-txt', textContent: isUr ? 'فرزندِ جناب' : 'Son of Mr & Mrs.' })
              ]),
              el('p', {
                className: 'hero-royal-name family-name second h-item',
                textContent: isUr ? 'محمد جاوید' : 'Muhammad Javed'
              })
            ]),
            el('div', { className: 'hero-details-plaque h-item' }, [
              el('span', { className: 'plaque-rivet tl', 'aria-hidden': 'true' }),
              el('span', { className: 'plaque-rivet tr', 'aria-hidden': 'true' }),
              el('span', { className: 'plaque-rivet bl', 'aria-hidden': 'true' }),
              el('span', { className: 'plaque-rivet br', 'aria-hidden': 'true' }),
              el('div', { className: 'hero-plaque-row' }, [
                heroCalIconSvg(),
                el('p', { className: 'hero-date date' }, dateLines)
              ]),
              el('div', { className: 'hero-plaque-sep', 'aria-hidden': 'true' }, [
                el('span'),
                el('i'),
                el('span')
              ]),
              el('div', { className: 'hero-plaque-row' }, [
                heroPinIconSvg(),
                el('p', { className: 'hero-city place', textContent: isUr ? heroCityUr : cfg.hero.city })
              ])
            ]),
            heroCeremonyStrip,
            scrollCueBtn
          ])
        ]),
        doors3dEl,
        el('div', { className: 'palace-video-scrim', 'aria-hidden': 'true' }),
        el('div', { className: 'palace-light-wash', 'aria-hidden': 'true' }),
        el('div', { className: 'palace-bloom-flash', 'aria-hidden': 'true' }),
        palaceStage,
        fxCanvas
      ]
    );

    // 2. Unified Royal Date Triptych & Timeless Royal Editorial Countdown Section
    const sd = cfg.saveDate;
    const cb = cfg.countdownBanner;
    const pad2 = (n) => String(n).padStart(2, '0');
    const initialCD = getCountdown(cb.targetDate);
    const numDays = el('span', { className: 'ed-cd-num', textContent: String(initialCD.days) });
    const numHours = el('span', { className: 'ed-cd-num', textContent: pad2(initialCD.hours) });
    const numMinutes = el('span', { className: 'ed-cd-num', textContent: pad2(initialCD.minutes) });
    const numSeconds = el('span', { className: 'ed-cd-num countdown-sec-num', textContent: pad2(initialCD.seconds) });
    let secTickToggle = false;

    countdownTimer = setInterval(() => {
      const cd = getCountdown(cb.targetDate);
      numDays.textContent = cd.days;
      numHours.textContent = pad2(cd.hours);
      numMinutes.textContent = pad2(cd.minutes);
      const nextSec = pad2(cd.seconds);
      if (numSeconds.textContent !== nextSec) {
        numSeconds.textContent = nextSec;
        secTickToggle = !secTickToggle;
        numSeconds.setAttribute('data-tick', secTickToggle ? 'a' : 'b');
      }
    }, 1000);

    const calFxCanvas = el('canvas', { className: 'cal-fx-canvas', 'aria-hidden': 'true' });
    const calDeck = el('div', { className: 'royal-cal-deck' });

    const calStage = el('div', { className: 'royal-calendar-stage fade-in-up fade-delay-2' }, [
      el('div', { className: 'cal-spotlight', 'aria-hidden': 'true' }),
      el('div', { className: 'royal-cal-stand' }, [calDeck])
    ]);

    const calUpperStage = el('div', { className: 'cal-upper-stage' }, [
      calFxCanvas,
      el('p', {
        className: 'save-date-eyebrow fade-in-up',
        textContent: isUr ? '✦ تاریخ محفوظ فرمائیں ✦' : '✦ MARK YOUR CALENDAR ✦'
      }),
      el('h2', {
        className: 'section-title fade-in-up',
        textContent: isUr ? 'یادگار تاریخیں' : sd.title
      }),
      el('img', {
        className: 'divider fade-in-up fade-delay-1',
        src: ASSETS.divider,
        alt: '',
        'aria-hidden': 'true',
        loading: 'lazy',
        decoding: 'async'
      }),
      calStage
    ]);

    const buildEdCol = (numNode, lblText, isSec = false) =>
      el('div', { className: `ed-cd-col${isSec ? ' is-sec' : ''}` }, [
        numNode,
        el('span', { className: 'ed-cd-lbl', textContent: lblText })
      ]);

    const buildEdSep = () => el('span', { className: 'ed-cd-sep', textContent: '✦', 'aria-hidden': 'true' });

    const buildAstrolabeHaloSvg = () =>
      svgEl(
        'svg',
        {
          class: 'horo-astrolabe-svg',
          viewBox: '0 0 220 220',
          fill: 'none',
          'aria-hidden': 'true'
        },
        [
          svgEl('circle', { cx: 110, cy: 110, r: 98, stroke: 'rgba(242,221,176,0.22)', 'stroke-width': 0.8, 'stroke-dasharray': '3 6' }),
          svgEl('circle', { cx: 110, cy: 110, r: 78, stroke: 'rgba(242,221,176,0.16)', 'stroke-width': 0.8 }),
          svgEl('polygon', { points: '110,14 134,86 206,110 134,134 110,206 86,134 14,110 86,86', stroke: 'rgba(242,221,176,0.14)', 'stroke-width': 0.75 })
        ]
      );

    const firstEv = cfg.events[0];
    const countdownIntegratedPanel = el('div', { className: 'countdown-lanterns-section cal-integrated-countdown' }, [
      buildAstrolabeHaloSvg(),
      el('div', { className: 'ed-cd-stage fade-in-up fade-delay-1' }, [
        el('p', {
          className: 'ed-cd-eyebrow',
          textContent: isUr ? '✦ پہلی تقریب تک ✦' : `✦ ${cb.until} ✦`
        }),
        el('h2', {
          className: 'countdown-script-title',
          textContent: isUr ? 'لمحوں کا انتظار' : 'Counting Down'
        }),
        el('div', { className: 'ed-cd-band', dir: 'ltr' }, [
          buildEdCol(numDays, isUr ? 'دن' : 'DAYS'),
          buildEdSep(),
          buildEdCol(numHours, isUr ? 'گھنٹے' : 'HRS'),
          buildEdSep(),
          buildEdCol(numMinutes, isUr ? 'منٹ' : 'MINS'),
          buildEdSep(),
          buildEdCol(numSeconds, isUr ? 'سیکنڈ' : 'SECS', true)
        ]),
        el('p', {
          className: 'ed-cd-note',
          textContent: isUr
            ? 'لاہور · ۳۰ جنوری ۲۰۲۷ · شام ۶ بجے'
            : `Lahore · ${firstEv ? firstEv.bigDayDate.replace(/([A-Z]+)/g, (w) => w.charAt(0) + w.slice(1).toLowerCase()) : '30 January 2027'} · 6:00 PM`
        })
      ])
    ]);

    const calendarCountdownEl = el('section', { className: 'save-date-section unified-cal-countdown' }, [
      calUpperStage,
      countdownIntegratedPanel
    ]);

    // 3. Upgraded Dear Family Heirloom Letter Section
    const df = cfg.dearFamily;
    const dearTitleText = state.guestName
      ? isUr
        ? `محترم ${state.guestName}`
        : `Dear ${state.guestName}`
      : isUr
      ? 'عزیز اہلِ خانہ اور دوست احباب'
      : df.title;
    const dearBodyP1 = isUr
      ? 'اللہ تعالیٰ کے فضل و کرم سے مسٹر اینڈ مسز حافظ تنویر حسین آپ کو اور آپ کے اہلِ خانہ کو اپنی عزیزہ کی شادی کی پُرمسرت تقریبات میں شرکت کی پُرخلوص دعوت دیتے ہیں'
      : df.p1;
    const dearHighlight = isUr
      ? 'دخترِ مسٹر اینڈ مسز حافظ تنویر حسین ہمراہ فرزندِ جناب محمد جاوید'
      : df.coupleHighlight;
    const dearBodyP2 = isUr
      ? 'اس نئے سفر کے آغاز پر آپ کی تشریف آوری، محبت اور پُرخلوص دعائیں ہمارے لیے سب سے قیمتی تحفہ ہیں۔'
      : df.p2;
    const dearFamilyEl = el('section', { className: 'dear-family-section ivory-couture-letter', id: 'sec-letter' }, [
      el('div', { className: 'hanging-ornaments', 'aria-hidden': 'true' }, [
        el('img', { src: ASSETS.hanging, alt: '', loading: 'lazy', decoding: 'async' }),
        el('img', { src: ASSETS.hanging, alt: '', loading: 'lazy', decoding: 'async', style: { transform: 'scaleX(-1)' } })
      ]),
      el('h2', {
        className: 'section-title fade-in-up',
        style: { whiteSpace: 'pre-line' },
        textContent: dearTitleText
      }),
      el('img', {
        className: 'divider fade-in-up fade-delay-1',
        src: ASSETS.divider,
        alt: '',
        'aria-hidden': 'true',
        loading: 'lazy',
        decoding: 'async'
      }),
      el('div', { className: 'dear-letter-frame fade-in-up fade-delay-2', dir: isUr ? 'rtl' : 'ltr' }, [
        el('span', { className: 'ec-corner tl', 'aria-hidden': 'true' }),
        el('span', { className: 'ec-corner tr', 'aria-hidden': 'true' }),
        el('span', { className: 'ec-corner bl', 'aria-hidden': 'true' }),
        el('span', { className: 'ec-corner br', 'aria-hidden': 'true' }),
        el('p', { className: 'dear-bismillah', lang: 'ar', dir: 'rtl', textContent: df.bismillah }),
        el('div', { className: 'body-text' }, [
          el('p', { textContent: dearBodyP1 }),
          el('div', { className: 'dear-couple-flourish', dir: isUr ? 'rtl' : 'ltr' }, [
            el('span', { className: 'dear-flourish-line', 'aria-hidden': 'true' }),
            el('span', { className: 'dear-couple-names', textContent: dearHighlight }),
            el('span', { className: 'dear-flourish-line right', 'aria-hidden': 'true' })
          ]),
          dearBodyP2 ? el('p', { className: 'dear-p2', textContent: dearBodyP2 }) : null
        ]),
        el(
          'button',
          {
            type: 'button',
            className: 'letter-wax-seal-ribbon letter-wax-btn',
            'aria-label': isUr ? 'دعوت نامہ شیئر کریں' : 'Share this wedding invitation',
            onClick: () => shareInvitation(cfg, isUr)
          },
          [
            el('span', { className: 'wax-tail left', 'aria-hidden': 'true' }),
            el('span', { className: 'wax-tail right', 'aria-hidden': 'true' }),
            el('span', { className: 'letter-wax-stamp' }, [el('span', { textContent: 'H & J' })]),
            el('span', { className: 'wax-share-hint', textContent: isUr ? 'شیئر کرنے کے لیے مہر دبائیں' : 'Tap seal to share invite' })
          ]
        )
      ])
    ]);

    // 4. Upgraded Multi-Event Function-Themed Royal Evening(s) Section
    const te = cfg.threeEvenings;
    if (state.eveningTab >= te.events.length) state.eveningTab = 0;
    const eveningCardInner = el('div', { className: 'evening-card-inner' });
    const eveningCardWrap = el(
      'div',
      {
        className: 'evening-royal-card fade-in-up fade-delay-2',
        role: 'tabpanel',
        id: 'evening-tabpanel',
        'aria-labelledby': `tab-${te.events[state.eveningTab].key}`
      },
      [eveningCardInner]
    );

    const clockIconSvg = () =>
      svgEl(
        'svg',
        {
          class: 'meta-row-icon',
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': 2,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'aria-hidden': 'true'
        },
        [svgEl('circle', { cx: 12, cy: 12, r: 9 }), svgEl('polyline', { points: '12 7 12 12 15.5 14' })]
      );

    const pinIconSvg = () =>
      svgEl(
        'svg',
        {
          class: 'meta-row-icon',
          viewBox: '0 0 24 24',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': 2,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'aria-hidden': 'true'
        },
        [svgEl('path', { d: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' }), svgEl('circle', { cx: 12, cy: 10, r: 3 })]
      );

    let storyBandWrap = null;
    let momentsBandWrap = null;
    let updateGalleryTheme = null;
    let syncVenueToKey = null;
    let stageEl = null;

    const URDU_EVENTS = {
      mehndi: {
        pillLabel: '۳۰ جنوری · مہندی',
        eyebrow: 'ہفتہ · ۳۰ جنوری ۲۰۲۷',
        title: 'تقریبِ مہندی',
        tagline: 'رسمِ حنا، موسیقی اور خوشیوں بھری پُرمسرت شام',
        timing: 'شام ۶:۰۰ تا ۹:۰۰ بجے',
        venueShort: 'کرسٹل میرج ہال، لاہور',
        venueAddr: 'نیا پل، کینال روڈ، تاجپورہ، لاہور',
        saveLabel: 'محفوظ کریں',
        itinerary: [
          { time: '۶:۰۰ بجے', title: 'استقبالِ مہمانان', detail: 'خوش آمدید اور پُرمسرت آغاز' },
          { time: '۷:۰۰ بجے', title: 'رسمِ حنا', detail: 'روایتی مہندی کی تقریب اور پُرخلوص دعائیں' },
          { time: '۸:۰۰ بجے', title: 'عشائیہ اور محفل', detail: 'عزیز و اقارب کے ساتھ پُرتکلف ضیافت' }
        ]
      },
      baraat: {
        pillLabel: '۳۱ جنوری · بارات',
        eyebrow: 'اتوار · ۳۱ جنوری ۲۰۲۷',
        title: 'تقریبِ بارات',
        tagline: 'محبت، دعاؤں اور لازوال خوشیوں کی شاندار شام',
        timing: 'شام ۶:۰۰ تا ۹:۰۰ بجے',
        venueShort: 'رحمت بینکوئٹ ہال، لاہور',
        venueAddr: 'سروس روڈ، ۳۲۴ گرینڈ ٹرنک روڈ، شالامار ٹاؤن، لاہور',
        saveLabel: 'محفوظ کریں',
        itinerary: [
          { time: '۶:۰۰ بجے', title: 'آمدِ بارات', detail: 'دولہا اور اہلِ خانہ کا پُرتپاک استقبال' },
          { time: '۷:۰۰ بجے', title: 'نکاح اور دعائیں', detail: 'پُرخلوص دعائیں اور خوشیوں بھری محفل' },
          { time: '۸:۰۰ بجے', title: 'عشائیہ اور رخصتی', detail: 'پُرتکلف ضیافت اور پُرمسرت رخصتی' }
        ]
      },
      walima: {
        pillLabel: '۱ فروری · ولیمہ',
        eyebrow: 'پیر · ۱ فروری ۲۰۲۷',
        title: 'تقریبِ ولیمہ',
        tagline: 'نئے جوڑے کی خوشی میں پُرتکلف تقریبِ ولیمہ',
        timing: 'شام ۶:۰۰ تا ۹:۰۰ بجے',
        venueShort: 'چشتی مارکی، لاہور',
        venueAddr: 'قائداعظم انٹرچینج، جی ٹی روڈ، لاہور',
        saveLabel: 'محفوظ کریں',
        itinerary: [
          { time: '۶:۰۰ بجے', title: 'استقبالِ مہمانان', detail: 'خوش آمدید اور خاندانی ملاقات' },
          { time: '۷:۰۰ بجے', title: 'نئے جوڑے کی آمد', detail: 'نئے جوڑے کا پُروقار استقبال' },
          { time: '۸:۰۰ بجے', title: 'عشائیہِ ولیمہ', detail: 'پُرتکلف ضیافت اور دعائیں' }
        ]
      }
    };

    const renderEveningCard = (evItem, fromUserClick = false) => {
      const uEv = isUr ? URDU_EVENTS[evItem.key] : null;
      eveningCardWrap.setAttribute('data-fn-theme', evItem.themeKey || evItem.key);
      eveningCardWrap.setAttribute('aria-labelledby', `tab-${evItem.key}`);
      dearFamilyEl.setAttribute('data-fn-theme', evItem.themeKey || evItem.key);
      if (storyBandWrap) storyBandWrap.setAttribute('data-band-theme', evItem.key);
      if (momentsBandWrap) momentsBandWrap.setAttribute('data-band-theme', evItem.key);
      if (stageEl) stageEl.setAttribute('data-stage-theme', evItem.key);
      if (updateGalleryTheme) updateGalleryTheme(evItem.key, evItem.label);
      if (fromUserClick && syncVenueToKey) syncVenueToKey(evItem.key);
      if (doorController?.setTheme) doorController.setTheme(evItem.key);
      if (flipController?.setTheme) flipController.setTheme(evItem.key);

      eveningCardInner.classList.remove('card-swap-in');
      eveningCardInner.innerHTML = '';
      eveningCardInner.appendChild(el('span', { className: 'ec-corner tl', 'aria-hidden': 'true' }));
      eveningCardInner.appendChild(el('span', { className: 'ec-corner tr', 'aria-hidden': 'true' }));
      eveningCardInner.appendChild(el('span', { className: 'ec-corner bl', 'aria-hidden': 'true' }));
      eveningCardInner.appendChild(el('span', { className: 'ec-corner br', 'aria-hidden': 'true' }));
      eveningCardInner.appendChild(
        el('div', { className: 'evening-crest-wrap' }, [
          el('span', { className: 'evening-crest-line', 'aria-hidden': 'true' }),
          el('div', { className: 'evening-crest-ring' }, [
            el('img', {
              className: 'evening-crest-img',
              src: evItem.medallion,
              alt: evItem.title,
              loading: 'lazy',
              decoding: 'async'
            })
          ]),
          el('span', { className: 'evening-crest-line right', 'aria-hidden': 'true' })
        ])
      );
      eveningCardInner.appendChild(el('span', { className: 'evening-date-pill', textContent: uEv ? uEv.eyebrow : evItem.eyebrow }));
      eveningCardInner.appendChild(el('h3', { className: 'evening-royal-name', textContent: uEv ? uEv.title : evItem.title }));
      eveningCardInner.appendChild(el('p', { className: 'evening-royal-tagline', textContent: uEv ? uEv.tagline : evItem.tagline }));
      eveningCardInner.appendChild(
        el('div', { className: 'evening-meta-list', dir: isUr ? 'rtl' : 'ltr' }, [
          el('div', { className: 'evening-meta-row' }, [
            el('span', { className: 'meta-row-lead' }, [
              clockIconSvg(),
              el('span', { className: 'evening-meta-lbl', textContent: isUr ? 'وقت' : 'TIMING' })
            ]),
            el('span', { className: 'evening-meta-val', textContent: uEv ? uEv.timing : evItem.timing })
          ]),
          el('div', { className: 'evening-meta-row' }, [
            el('span', { className: 'meta-row-lead' }, [
              pinIconSvg(),
              el('span', { className: 'evening-meta-lbl', textContent: isUr ? 'مقام' : 'VENUE' })
            ]),
            el('div', { className: 'evening-venue-stack' }, [
              el('span', { className: 'evening-meta-val', textContent: uEv ? uEv.venueShort : evItem.venueName }),
              el('span', { className: 'evening-meta-addr', textContent: uEv ? uEv.venueAddr : evItem.venueAddr })
            ])
          ])
        ])
      );
      const stepsList = uEv ? uEv.itinerary : evItem.itinerary;
      eveningCardInner.appendChild(
        el('div', { className: 'evening-itinerary', dir: isUr ? 'rtl' : 'ltr' }, [
          el('div', { className: 'evening-itinerary-rail', 'aria-hidden': 'true' }),
          ...stepsList.map((step, sIdx) =>
            el('div', { className: 'evening-step', style: { '--step-i': String(sIdx) } }, [
              el('div', { className: 'evening-step-marker', 'aria-hidden': 'true' }, [
                el('span', { className: 'evening-step-dot' })
              ]),
              el('div', { className: 'evening-step-body' }, [
                el('div', { className: 'evening-step-head' }, [
                  el('span', { className: 'evening-step-title', textContent: step.title }),
                  el('span', { className: 'evening-step-time', textContent: step.time })
                ]),
                el('p', { className: 'evening-step-detail', textContent: step.detail })
              ])
            ])
          )
        ])
      );
      eveningCardInner.appendChild(
        el('div', { className: 'evening-actions-row' }, [
          el(
            'a',
            {
              className: 'evening-cal-btn',
              href: buildGoogleCalendarUrl(evItem.calendarEvent),
              target: '_blank',
              rel: 'noopener noreferrer',
              onClick: () => showRoyalToast(`Opening Calendar for ${evItem.title} ✦`)
            },
            [
              svgEl(
                'svg',
                {
                  viewBox: '0 0 24 24',
                  fill: 'none',
                  stroke: 'currentColor',
                  'stroke-width': 2,
                  'stroke-linecap': 'round',
                  'stroke-linejoin': 'round',
                  'aria-hidden': 'true'
                },
                [
                  svgEl('rect', { x: 3, y: 4, width: 18, height: 18, rx: 2, ry: 2 }),
                  svgEl('line', { x1: 16, y1: 2, x2: 16, y2: 6 }),
                  svgEl('line', { x1: 8, y1: 2, x2: 8, y2: 6 }),
                  svgEl('line', { x1: 3, y1: 10, x2: 21, y2: 10 })
                ]
              ),
              el('span', { textContent: uEv ? uEv.saveLabel : 'Save Date' })
            ]
          ),
          el(
            'a',
            {
              className: 'evening-map-link',
              href: evItem.mapUrl,
              target: '_blank',
              rel: 'noopener noreferrer'
            },
            [pinIconSvg(), el('span', { textContent: isUr ? 'لوکیشن' : 'Directions' })]
          )
        ])
      );
      const copyBtn = el(
        'button',
        {
          type: 'button',
          className: 'evening-copy-btn',
          onClick: () => {
            const fullAddr = `${evItem.venueName}, ${evItem.venueAddr}`;
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(fullAddr).catch(() => {});
            }
            const labelSpan = copyBtn.querySelector('span');
            if (labelSpan) labelSpan.textContent = isUr ? '✓ کاپی ہو گیا' : '✓ Copied';
            copyBtn.classList.add('is-copied');
            showRoyalToast(isUr ? 'مقام کا پتہ کاپی ہو گیا ✦' : 'Venue address copied ✦');
            setTimeout(() => {
              if (labelSpan) labelSpan.textContent = isUr ? '⧉ پتہ کاپی کریں' : '⧉ Copy Address';
              copyBtn.classList.remove('is-copied');
            }, 2200);
          }
        },
        [el('span', { textContent: isUr ? '⧉ پتہ کاپی کریں' : '⧉ Copy Address' })]
      );

      eveningCardInner.appendChild(
        el('div', { className: 'rsvp-couture-bar' }, [
          el(
            'button',
            {
              type: 'button',
              className: 'rsvp-wa-btn',
              onClick: () => {
                triggerHaptic(14);
                openRsvpModal(evItem.key);
              }
            },
            [
              svgEl(
                'svg',
                {
                  viewBox: '0 0 24 24',
                  fill: 'none',
                  stroke: 'currentColor',
                  'stroke-width': 2,
                  'stroke-linecap': 'round',
                  'stroke-linejoin': 'round',
                  'aria-hidden': 'true'
                },
                [
                  svgEl('path', { d: 'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z' })
                ]
              ),
              el('span', { textContent: isUr ? 'شرکت کی تصدیق کریں (RSVP)' : 'Confirm Attendance (RSVP)' })
            ]
          ),
          el('div', { className: 'rsvp-call-row' }, [
            el(
              'button',
              {
                type: 'button',
                className: 'evening-ics-btn',
                onClick: () =>
                  downloadIcsFile(
                    evItem.calendarEvent,
                    evItem.calendarEvent.filename,
                    isUr ? `${uEv ? uEv.title : evItem.title} کیلنڈر میں محفوظ ہو گئی ✦` : `${evItem.title} saved (.ics) ✦`
                  )
              },
              [el('span', { textContent: isUr ? '↓ .ics کیلنڈر' : '↓ .ics File' })]
            ),
            copyBtn,
            el('a', { className: 'rsvp-call-link', href: 'tel:+923224868128', dir: 'ltr', 'aria-label': isUr ? 'رابطہ نمبر 03224868128 پر کال کریں' : 'Call 03224868128' }, ['☎ 03224868128'])
          ])
        ])
      );
      void eveningCardInner.offsetWidth;
      eveningCardInner.classList.add('card-swap-in');
    };

    renderEveningCard(te.events[state.eveningTab]);

    const formatLaymanTab = (evItem) => {
      if (isUr) {
        if (evItem.key === 'mehndi') return { top: '۳۰ جنوری', sub: 'مہندی' };
        if (evItem.key === 'baraat') return { top: '۳۱ جنوری', sub: 'بارات' };
        return { top: '۱ فروری', sub: 'ولیمہ' };
      }
      if (evItem.key === 'mehndi') return { top: '30 JAN', sub: 'Mehndi' };
      if (evItem.key === 'baraat') return { top: '31 JAN', sub: 'Baraat' };
      return { top: '1 FEB', sub: 'Walima' };
    };

    let selectEveningTab = null;

    const eveningTabsNode =
      te.events.length > 1
        ? el('div', { className: 'evening-tabs-wrap fade-in-up fade-delay-1' }, [
            el('p', {
              className: 'evening-tabs-hint',
              textContent: isUr ? 'تفصیلات دیکھنے کے لیے تقریب منتخب کریں' : 'Tap an event below to explore details'
            }),
            el(
              'div',
              { className: 'evening-tabs', role: 'tablist', focusgroup: 'tablist nomemory', 'aria-label': 'Invited ceremonies' },
              te.events.map((evItem, idx) => {
                const lbl = formatLaymanTab(evItem);
                return el(
                  'button',
                  {
                    type: 'button',
                    role: 'tab',
                    id: `tab-${evItem.key}`,
                    'data-fn-theme': evItem.key,
                    'aria-selected': String(idx === state.eveningTab),
                    focusgroupstart: idx === state.eveningTab ? '' : false,
                    tabindex: idx === state.eveningTab ? '0' : '-1',
                    className: `evening-tab-pill${idx === state.eveningTab ? ' active' : ''}`,
                    onClick: () => selectEveningTab && selectEveningTab(idx, false),
                    onKeyDown: (e) => {
                      const dir = isUr ? -1 : 1;
                      if (e.key === 'ArrowRight') {
                        e.preventDefault();
                        selectEveningTab && selectEveningTab((idx + dir + te.events.length) % te.events.length, true);
                      } else if (e.key === 'ArrowLeft') {
                        e.preventDefault();
                        selectEveningTab && selectEveningTab((idx - dir + te.events.length) % te.events.length, true);
                      } else if (e.key === 'Home') {
                        e.preventDefault();
                        selectEveningTab && selectEveningTab(0, true);
                      } else if (e.key === 'End') {
                        e.preventDefault();
                        selectEveningTab && selectEveningTab(te.events.length - 1, true);
                      }
                    }
                  },
                  [
                    el('span', { className: 'tab-top-row' }, [
                      el('span', { className: 'tab-theme-dot', 'aria-hidden': 'true' }),
                      el('span', { className: 'tab-date-txt', textContent: lbl.top })
                    ]),
                    el('span', { className: 'tab-sub-txt', textContent: lbl.sub })
                  ]
                );
              })
            )
          ])
        : null;

    selectEveningTab = (idx, moveFocus = false) => {
      if (state.eveningTab === idx) {
        if (moveFocus) eveningTabsNode?.querySelectorAll('[role="tab"]')[idx]?.focus();
        return;
      }
      const applyTab = () => {
        state.eveningTab = idx;
        const tabsRow = eveningTabsNode && eveningTabsNode.querySelector('.evening-tabs');
        if (tabsRow) {
          Array.from(tabsRow.children).forEach((btn, bi) => {
            btn.classList.toggle('active', bi === idx);
            btn.setAttribute('aria-selected', String(bi === idx));
            btn.toggleAttribute('focusgroupstart', bi === idx);
            btn.setAttribute('tabindex', bi === idx ? '0' : '-1');
          });
        }
        renderEveningCard(te.events[idx], true);
      };
      if (document.startViewTransition && !prefersReducedMotion()) {
        const vt = document.startViewTransition(applyTab);
        if (moveFocus) vt.finished.finally(() => eveningTabsNode?.querySelectorAll('[role="tab"]')[idx]?.focus());
      } else {
        applyTab();
        if (moveFocus) eveningTabsNode?.querySelectorAll('[role="tab"]')[idx]?.focus();
      }
    };

    const eveningsEl = el('section', { className: 'three-evenings-section', id: 'sec-evenings' }, [
      el('div', { className: 'evenings-hanging-ornaments', 'aria-hidden': 'true' }, [
        el('img', { src: ASSETS.hanging, alt: '', className: 'evenings-hanging-left', loading: 'lazy', decoding: 'async' }),
        el('img', { src: ASSETS.hanging, alt: '', className: 'evenings-hanging-right', loading: 'lazy', decoding: 'async' })
      ]),
      el('div', { className: 'evenings-header fade-in-up' }, [
        el('h2', { className: 'evenings-title', textContent: isUr ? 'تقریبات کی تفصیلات' : te.title }),
        el('img', { className: 'evenings-divider', src: ASSETS.divider, alt: '', 'aria-hidden': 'true', loading: 'lazy', decoding: 'async' })
      ]),
      eveningTabsNode,
      eveningCardWrap
    ]);

    // 5. Upgraded Self-Sizing Architectural Venue Arch Section
    const vn = cfg.venue;
    if (state.venueTab >= vn.venues.length) state.venueTab = 0;
    const activeVenue = vn.venues[state.venueTab] || vn.venues[0];
    const venueArchBody = el('div', { className: 'venue-arch-body', dir: 'ltr' });
    const venueArchShell = el('div', { className: 'venue-royal-arch fade-in-up fade-delay-2' }, [
      el('div', { className: 'venue-arch-crown' }, [buildVenueArchCrownSvg()]),
      venueArchBody
    ]);

    const renderVenueCard = (venueItem) => {
      venueArchShell.setAttribute('data-fn-theme', venueItem.key);
      venueArchBody.classList.remove('card-swap-in');
      venueArchBody.innerHTML = '';
      venueArchBody.appendChild(el('span', { className: 'ec-corner bl', 'aria-hidden': 'true' }));
      venueArchBody.appendChild(el('span', { className: 'ec-corner br', 'aria-hidden': 'true' }));
      venueArchBody.appendChild(
        el('span', { className: 'venue-fn-badge', textContent: `${venueItem.tab} · ${venueItem.event}` })
      );
      venueArchBody.appendChild(el('h3', { className: 'venue-event-name', textContent: venueItem.name }));
      venueArchBody.appendChild(el('p', { className: 'venue-event-addr', textContent: venueItem.addr }));

      if (venueItem.schedule && venueItem.schedule.length > 0) {
        venueArchBody.appendChild(
          el(
            'div',
            { className: 'venue-schedule' },
            venueItem.schedule.map((item) =>
              el('div', { className: 'venue-schedule-item' }, [
                el('span', { className: 'schedule-time', textContent: item.time }),
                el('span', { className: 'schedule-sep', textContent: '·' }),
                el('span', { className: 'schedule-label', textContent: item.label })
              ])
            )
          )
        );
      }

      const copyBtn = el('button', {
        type: 'button',
        className: 'venue-copy-btn',
        textContent: 'Copy Address',
        onClick: () => {
          const fullText = `${venueItem.name}, ${venueItem.addr}`;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(fullText).catch(() => {});
          }
          copyBtn.textContent = 'Copied ✓';
          showRoyalToast('Venue address copied ✦');
          setTimeout(() => {
            copyBtn.textContent = 'Copy Address';
          }, 2000);
        }
      });

      venueArchBody.appendChild(
        el('div', { className: 'venue-actions-row' }, [
          el(
            'a',
            {
              className: 'venue-map-btn',
              href: venueItem.mapUrl,
              target: '_blank',
              rel: 'noopener noreferrer'
            },
            [
              svgEl(
                'svg',
                {
                  class: 'map-pin-icon',
                  viewBox: '0 0 24 24',
                  fill: 'none',
                  stroke: 'currentColor',
                  'stroke-width': 2,
                  'stroke-linecap': 'round',
                  'stroke-linejoin': 'round'
                },
                [
                  svgEl('path', { d: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' }),
                  svgEl('circle', { cx: 12, cy: 10, r: 3 })
                ]
              ),
              el('span', { textContent: vn.mapBtn })
            ]
          ),
          copyBtn
        ])
      );
      void venueArchBody.offsetWidth;
      venueArchBody.classList.add('card-swap-in');
    };

    renderVenueCard(activeVenue);

    const venueTabsNode =
      vn.venues.length > 1
        ? el(
            'div',
            { className: 'venue-tabs fade-in-up fade-delay-1' },
            vn.venues.map((vItem, idx) =>
              el(
                'button',
                {
                  type: 'button',
                  'data-fn-theme': vItem.key,
                  className: `venue-tab-pill${idx === state.venueTab ? ' active' : ''}`,
                  onClick: () => {
                    if (state.venueTab === idx) return;
                    state.venueTab = idx;
                    Array.from(venueTabsNode.children).forEach((btn, bi) => {
                      btn.classList.toggle('active', bi === idx);
                    });
                    renderVenueCard(vn.venues[idx]);
                  }
                },
                [
                  el('span', { className: 'tab-theme-dot', 'aria-hidden': 'true' }),
                  el('span', { textContent: vItem.tab })
                ]
              )
            )
          )
        : null;

    syncVenueToKey = (themeKey) => {
      const matchIdx = vn.venues.findIndex((v) => v.key === themeKey);
      if (matchIdx === -1 || matchIdx === state.venueTab) return;
      state.venueTab = matchIdx;
      if (venueTabsNode) {
        Array.from(venueTabsNode.children).forEach((btn, bi) => {
          btn.classList.toggle('active', bi === matchIdx);
        });
      }
      renderVenueCard(vn.venues[matchIdx]);
    };

    const venueEl = el('section', { className: 'venue-section', id: 'sec-venue' }, [
      el('h2', { className: 'section-title fade-in-up', textContent: isUr ? 'مقامِ تقریب' : vn.title }),
      el('img', {
        className: 'divider fade-in-up fade-delay-1',
        src: ASSETS.divider,
        alt: '',
        'aria-hidden': 'true',
        loading: 'lazy',
        decoding: 'async'
      }),
      venueTabsNode,
      venueArchShell
    ]);

    // 6. Upgraded Royal Gallery Section (Function-Specific Photos)
    let dragStartX = null;
    let dragStartY = null;
    let isHorizontalDrag = null;
    const initialEveningObj = te.events[state.eveningTab] || te.events[0];
    const initialGalleryTheme = initialEveningObj.key;
    let activePhotos = getGalleryPhotosForTheme(initialGalleryTheme);
    if (state.galleryIndex >= activePhotos.length) state.galleryIndex = 0;

    const trackEl = el('div', {
      className: 'gallery-track',
      style: { transform: `translateX(${-state.galleryIndex * 100}%)` }
    });
    const galleryThemeBadge = el('span', {
      className: 'gallery-theme-badge',
      textContent: `${initialEveningObj.label} · Moments`
    });
    const galleryCounter = el('span', { className: 'gallery-counter' });
    const galleryCaption = el('p', { className: 'gallery-caption' });
    const dotsContainer = el('div', { className: 'gallery-dots', role: 'tablist', 'aria-label': 'Photos' });

    const setGallerySlide = (nextIdx) => {
      const len = activePhotos.length;
      if (!len) return;
      state.galleryIndex = ((nextIdx % len) + len) % len;
      trackEl.classList.remove('dragging');
      trackEl.style.transform = `translateX(${-state.galleryIndex * 100}%)`;
      Array.from(trackEl.children).forEach((slide, idx) => {
        slide.classList.toggle('is-active', idx === state.galleryIndex);
      });
      Array.from(dotsContainer.children).forEach((dot, idx) => {
        const active = idx === state.galleryIndex;
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-selected', String(active));
      });
      galleryCounter.textContent = `${state.galleryIndex + 1} / ${len}`;
      galleryCaption.textContent = activePhotos[state.galleryIndex]?.caption || '';
      const nextPhoto = activePhotos[(state.galleryIndex + 1) % len];
      if (nextPhoto) prefetchImage(nextPhoto.src, false);
    };

    // Native <dialog closedby="any"> Fullscreen Gallery Lightbox
    const lightboxImg = el('img', { className: 'lightbox-img', alt: '' });
    const lightboxCap = el('p', { className: 'lightbox-caption' });
    const lightboxCounter = el('span', { className: 'lightbox-counter' });
    const lightboxDialog = el(
      'dialog',
      {
        className: 'gallery-lightbox',
        closedby: 'any',
        'aria-label': 'Full photo preview'
      },
      [
        el('div', { className: 'lightbox-inner' }, [
          el('button', {
            type: 'button',
            className: 'lightbox-close',
            'aria-label': 'Close photo preview',
            textContent: '×',
            onClick: () => lightboxDialog.close()
          }),
          el('div', { className: 'lightbox-img-wrap' }, [
            lightboxImg,
            el('button', {
              type: 'button',
              className: 'lightbox-nav prev',
              'aria-label': 'Previous photo',
              textContent: '‹',
              onClick: () => {
                setGallerySlide(state.galleryIndex - 1);
                syncLightbox();
              }
            }),
            el('button', {
              type: 'button',
              className: 'lightbox-nav next',
              'aria-label': 'Next photo',
              textContent: '›',
              onClick: () => {
                setGallerySlide(state.galleryIndex + 1);
                syncLightbox();
              }
            })
          ]),
          el('div', { className: 'lightbox-meta' }, [lightboxCounter, lightboxCap])
        ])
      ]
    );

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      lightboxDialog.addEventListener('click', (event) => {
        if (event.target !== lightboxDialog) return;
        const rect = lightboxDialog.getBoundingClientRect();
        const isInside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!isInside) lightboxDialog.close();
      });
    }

    const syncLightbox = () => {
      const p = activePhotos[state.galleryIndex];
      if (!p) return;
      lightboxImg.src = p.src;
      lightboxImg.alt = p.alt || '';
      lightboxCap.textContent = p.caption || '';
      lightboxCounter.textContent = `${state.galleryIndex + 1} / ${activePhotos.length}`;
    };

    const openGalleryLightbox = (idx) => {
      if (typeof idx === 'number') setGallerySlide(idx);
      syncLightbox();
      try {
        if (typeof lightboxDialog.showModal === 'function') lightboxDialog.showModal();
      } catch {}
    };

    const renderGallerySlides = (photos) => {
      activePhotos = photos;
      state.galleryIndex = 0;
      trackEl.innerHTML = '';
      dotsContainer.innerHTML = '';
      photos.forEach((photo, idx) => {
        const imgAttrs = {
          src: photo.src,
          alt: photo.alt,
          loading: 'lazy',
          decoding: 'async',
          draggable: 'false'
        };
        if (photo.pos) imgAttrs.style = { objectPosition: photo.pos };
        trackEl.appendChild(
          el(
            'div',
            {
              className: `gallery-slide${idx === 0 ? ' is-active' : ''}`,
              role: 'group',
              'aria-roledescription': 'slide',
              'aria-label': `Photo ${idx + 1} of ${photos.length}`,
              onClick: () => openGalleryLightbox(idx)
            },
            [
              el('img', imgAttrs),
              el('span', { className: 'gallery-zoom-hint', textContent: '⤢', 'aria-hidden': 'true' })
            ]
          )
        );
        dotsContainer.appendChild(
          el('button', {
            type: 'button',
            role: 'tab',
            'aria-selected': String(idx === 0),
            className: `gallery-dot${idx === 0 ? ' active' : ''}`,
            'aria-label': `Go to photo ${idx + 1}`,
            onClick: () => setGallerySlide(idx)
          })
        );
      });
      setGallerySlide(0);
    };

    renderGallerySlides(activePhotos);
    updateGalleryTheme = (themeKey, labelText) => {
      if (labelText) galleryThemeBadge.textContent = `${labelText} · Moments`;
      const nextSet = getGalleryPhotosForTheme(themeKey);
      if (nextSet !== activePhotos) {
        renderGallerySlides(nextSet);
      }
    };

    const prevGalleryBtn = el('button', {
      type: 'button',
      className: 'gallery-nav-btn prev',
      'aria-label': 'Previous photo',
      textContent: '‹',
      onClick: (e) => {
        e.stopPropagation();
        setGallerySlide(state.galleryIndex - 1);
      }
    });
    const nextGalleryBtn = el('button', {
      type: 'button',
      className: 'gallery-nav-btn next',
      'aria-label': 'Next photo',
      textContent: '›',
      onClick: (e) => {
        e.stopPropagation();
        setGallerySlide(state.galleryIndex + 1);
      }
    });

    const slideshowEl = el(
      'div',
      {
        className: 'gallery-slideshow',
        tabindex: '0',
        role: 'region',
        'aria-roledescription': 'carousel',
        'aria-label': 'Wedding photo gallery',
        onPointerDown: (e) => {
          if (e.target && e.target.closest && e.target.closest('button')) return;
          if (e.pointerType !== 'mouse' || e.button === 0) {
            dragStartX = e.clientX;
            dragStartY = e.clientY;
            isHorizontalDrag = null;
            trackEl.classList.add('dragging');
            try {
              slideshowEl.setPointerCapture(e.pointerId);
            } catch {}
          }
        },
        onPointerMove: (e) => {
          if (dragStartX === null) return;
          const dx = e.clientX - dragStartX;
          const dy = e.clientY - dragStartY;
          if (isHorizontalDrag === null && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
            isHorizontalDrag = Math.abs(dx) > Math.abs(dy);
          }
          if (isHorizontalDrag) {
            const w = slideshowEl.offsetWidth || 320;
            const pct = (dx / w) * 100;
            trackEl.style.transform = `translateX(${-state.galleryIndex * 100 + pct}%)`;
          }
        },
        onPointerUp: (e) => {
          if (dragStartX === null) return;
          const dx = e.clientX - dragStartX;
          const dy = e.clientY - dragStartY;
          const wasHorizontal = isHorizontalDrag;
          dragStartX = null;
          dragStartY = null;
          isHorizontalDrag = null;
          try {
            if (slideshowEl.hasPointerCapture(e.pointerId)) slideshowEl.releasePointerCapture(e.pointerId);
          } catch {}
          if (wasHorizontal && Math.abs(dx) > 35) {
            setGallerySlide(dx < 0 ? state.galleryIndex + 1 : state.galleryIndex - 1);
          } else {
            setGallerySlide(state.galleryIndex);
            if (!wasHorizontal && Math.abs(dx) < 10 && Math.abs(dy) < 10) {
              openGalleryLightbox(state.galleryIndex);
            }
          }
        },
        onPointerCancel: () => {
          dragStartX = null;
          dragStartY = null;
          isHorizontalDrag = null;
          setGallerySlide(state.galleryIndex);
        },
        onKeyDown: (e) => {
          if (e.key === 'ArrowLeft') setGallerySlide(state.galleryIndex - 1);
          else if (e.key === 'ArrowRight') setGallerySlide(state.galleryIndex + 1);
        }
      },
      [trackEl, galleryThemeBadge, galleryCounter, prevGalleryBtn, nextGalleryBtn]
    );

    const galleryEl = el('section', { className: 'gallery-section', id: 'sec-gallery' }, [
      el('h2', { className: 'section-title fade-in-up', textContent: isUr ? 'حسین لمحات' : cfg.gallery.title }),
      el('img', {
        className: 'divider fade-in-up fade-delay-1',
        src: ASSETS.divider,
        alt: '',
        'aria-hidden': 'true',
        loading: 'lazy',
        decoding: 'async'
      }),
      el('div', { className: 'gallery-royal-frame fade-in-up fade-delay-2' }, [slideshowEl]),
      galleryCaption,
      dotsContainer,
      lightboxDialog
    ]);

    // 7. Upgraded Signoff / Closing Dua Sanctuary + Persisted Interactive Blessings & Footer Actions
    const so = cfg.signoff;
    const blessBurstHost = el('div', { className: 'bless-burst-host', 'aria-hidden': 'true' });
    let blessTaps = 0;
    try {
      blessTaps = Math.max(0, parseInt(window.localStorage.getItem('arfa_shadi_blessings_v1') || '0', 10) || 0);
    } catch {}
    const formatBlessLabel = (count) => {
      if (count <= 0) return isUr ? '♥  نئے جوڑے کے لیے پُرخلوص دعائیں بھیجیں ✦' : '♥  Send Warm Blessings ✦';
      if (count === 1) return isUr ? '♥ محبت بھری دعائیں بھیج دی گئیں ✦' : '♥ Blessings Sent with Love ✦';
      return isUr ? `♥ ${count} پُرخلوص دعائیں بھیج دی گئیں ✦` : `♥ ${count} Warm Blessings Sent ✦`;
    };
    const blessBtn = el(
      'button',
      {
        type: 'button',
        className: `bless-btn${blessTaps > 0 ? ' blessed' : ''}`,
        onClick: () => {
          triggerHaptic([12, 30, 12]);
          blessTaps += 1;
          try {
            window.localStorage.setItem('arfa_shadi_blessings_v1', String(blessTaps));
          } catch {}
          blessBtn.classList.add('blessed');
          blessBtn.textContent = formatBlessLabel(blessTaps);
          showRoyalToast(
            blessTaps === 1
              ? isUr
                ? 'آپ کی پُرخلوص دعاؤں کا شکریہ ✦'
                : 'Thank you for your heartfelt prayers ✦'
              : isUr
              ? 'جزاک اللہ خیر، آپ کی دعاؤں کا شکریہ ✦'
              : 'JazakAllah Khair for your abundant duas ✦'
          );
          const symbols = ['✦', '♥', '✧', '♥', '✦', '✧', '♥'];
          symbols.forEach((sym, idx) => {
            const spark = el('span', {
              className: 'bless-float',
              textContent: sym,
              style: {
                left: `${14 + idx * 12 + (Math.random() - 0.5) * 6}%`,
                animationDelay: `${idx * 65}ms`
              }
            });
            blessBurstHost.appendChild(spark);
            setTimeout(() => spark.remove(), 1450);
          });
        }
      },
      [formatBlessLabel(blessTaps)]
    );

    const signoffFooterActions = el('div', { className: 'signoff-actions-bar fade-in-up fade-delay-2' }, [
      el(
        'button',
        {
          type: 'button',
          className: 'signoff-action-pill',
          onClick: () => shareInvitation(cfg, isUr)
        },
        [shareIconSvg(), el('span', { textContent: isUr ? 'دعوت نامہ شیئر کریں' : 'Share Invite' })]
      ),
      el(
        'button',
        {
          type: 'button',
          className: 'signoff-action-pill',
          onClick: () => {
            if (viewportEl) viewportEl.scrollTo({ top: 0, behavior: 'smooth' });
          }
        },
        [el('span', { textContent: isUr ? '↑ اوپر جائیں' : '↑ Back to Top' })]
      )
    ]);

    const signoffEl = el('section', { className: `signoff-section${isUr ? ' ur-mode' : ''}`, id: 'sec-dua' }, [
      el('img', { className: 'signoff-bg', src: ASSETS.duaBg, alt: '', 'aria-hidden': 'true', loading: 'lazy', decoding: 'async' }),
      el('div', { className: 'signoff-content' }, [
        el('div', { className: 'signoff-sanctuary fade-in-up fade-delay-1' }, [
          el('span', { className: 'ec-corner tl', 'aria-hidden': 'true' }),
          el('span', { className: 'ec-corner tr', 'aria-hidden': 'true' }),
          el('span', { className: 'ec-corner bl', 'aria-hidden': 'true' }),
          el('span', { className: 'ec-corner br', 'aria-hidden': 'true' }),
          el('div', { className: 'signoff-blessing-block' }, [
            el('p', { className: 'dua-text signoff-verse-arabic', dir: 'rtl', textContent: so.verseArabic }),
            el('p', {
              className: 'signoff-trans',
              dir: isUr ? 'rtl' : 'ltr',
              textContent: isUr ? '”اور ہم نے تمہیں جوڑوں کی صورت میں پیدا کیا“' : `“${so.verseTranslation}”`
            }),
            el('p', {
              className: 'signoff-ref',
              dir: isUr ? 'rtl' : 'ltr',
              textContent: isUr ? 'القرآن ۷۸:۸ — سورۃ النبا' : so.verseRef
            })
          ]),
          el('div', { className: 'signoff-sep', 'aria-hidden': 'true' }, [
            el('span', { className: 'signoff-sep-line' }),
            el('span', { textContent: '✦' }),
            el('span', { className: 'signoff-sep-line right' })
          ]),
          el('div', { className: 'signoff-blessing-block' }, [
            el('p', { className: 'dua-text signoff-dua-arabic', dir: 'rtl', textContent: so.duaArabic }),
            el('p', {
              className: 'signoff-trans',
              dir: isUr ? 'rtl' : 'ltr',
              textContent: isUr
                ? '”اللہ تعالیٰ آپ دونوں کو برکت دے، آپ پر اپنی رحمتیں نازل فرمائے اور آپ کو خیر و بھلائی میں جمع فرمائے۔“'
                : `“${so.duaTranslation}”`
            })
          ]),
          el('div', { className: 'bless-wrap' }, [blessBurstHost, blessBtn])
        ]),
        el('p', {
          className: 'closing-text fade-in-up fade-delay-2',
          dir: isUr ? 'rtl' : 'ltr',
          textContent: isUr ? 'محبت اور پُرخلوص دعاؤں کے ساتھ' : so.closing
        }),
        el('p', {
          className: 'brand fade-in-up fade-delay-2',
          dir: isUr ? 'rtl' : 'ltr',
          textContent: isUr ? 'اہلِ خانہ مسٹر اینڈ مسز حافظ تنویر حسین' : so.brand
        }),
        signoffFooterActions
      ])
    ]);

    calendarCountdownEl.id = 'sec-dates';
    if (!state.isRevealed) {
      calendarCountdownEl.setAttribute('inert', '');
      signoffEl.setAttribute('inert', '');
    }
    calendarCountdownEl.setAttribute('data-locked-until-reveal', 'true');
    signoffEl.setAttribute('data-locked-until-reveal', 'true');

    if (!audioEl) {
      audioEl = el('audio', {
        src: ASSETS.audio,
        loop: 'true',
        preload: 'none',
        onEnded: () => {
          state.isPlaying = false;
          updateControlsUI();
        }
      });
    }

    const activeBandTheme = (te.events[state.eveningTab] || te.events[0]).key;

    const buildCoutureSeam = (bgVar) =>
      el('div', { className: 'couture-section-seam', style: { background: bgVar }, 'aria-hidden': 'true' }, [
        el('span'),
        el('i'),
        el('span')
      ]);

    storyBandWrap = el(
      'div',
      {
        className: 'story-evenings-band unified-sapphire-scroll',
        'data-band-theme': activeBandTheme,
        'data-locked-until-reveal': 'true',
        inert: !state.isRevealed
      },
      [
        buildCoutureSeam('linear-gradient(180deg, #09152d 0%, #0b1936 100%)'),
        dearFamilyEl,
        buildCoutureSeam('linear-gradient(180deg, #0b1936 0%, #09152d 100%)'),
        eveningsEl
      ]
    );

    momentsBandWrap = el(
      'div',
      {
        className: 'moments-band',
        'data-band-theme': activeBandTheme
      },
      [
        buildCoutureSeam('linear-gradient(180deg, var(--story-band-bottom) 0%, var(--moments-band-top) 100%)'),
        galleryEl,
        buildCoutureSeam('linear-gradient(180deg, var(--moments-band-bottom) 0%, #140509 100%)')
      ]
    );

    const cardEl = el(
      'main',
      {
        className: `card ${state.isRevealed ? 'revealed' : ''}${isUr ? ' lang-ur' : ''} notranslate`,
        'data-theme': cfg.primaryTheme,
        dir: isUr ? 'rtl' : 'ltr',
        translate: 'no'
      },
      [
        entranceEl,
        el('div', { className: 'hero-to-dates-seam', 'aria-hidden': 'true' }, [
          el('span'),
          el('i'),
          el('span')
        ]),
        calendarCountdownEl,
        storyBandWrap,
        buildCoutureSeam('linear-gradient(180deg, #09152d 0%, #081329 100%)'),
        signoffEl
      ]
    );

    viewportEl = el(
      'div',
      {
        className: 'demo-viewport',
        id: 'viewport',
        style: { overflowY: state.isRevealed ? 'auto' : 'hidden' }
      },
      [audioEl, cardEl]
    );

    // Top liquid-gold reading progress bar + Floating quick-jump dock + Royal Toast
    const progressFill = el('span', { className: 'journey-progress-fill' });
    const progressBar = el('div', { className: 'journey-progress-bar', 'aria-hidden': 'true' }, [progressFill]);

    const buildDockIcon = (type) => {
      const attrs = {
        class: 'dock-icon',
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        'stroke-width': 2,
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'aria-hidden': 'true'
      };
      if (type === 'dates') {
        return svgEl('svg', attrs, [
          svgEl('rect', { x: 3, y: 4, width: 18, height: 18, rx: 2 }),
          svgEl('line', { x1: 16, y1: 2, x2: 16, y2: 6 }),
          svgEl('line', { x1: 8, y1: 2, x2: 8, y2: 6 }),
          svgEl('line', { x1: 3, y1: 10, x2: 21, y2: 10 })
        ]);
      }
      if (type === 'events') {
        return svgEl('svg', attrs, [
          svgEl('polygon', { points: '12 2 14.8 9.2 22 12 14.8 14.8 12 22 9.2 14.8 2 12 9.2 9.2 12 2' })
        ]);
      }
      if (type === 'gallery') {
        return svgEl('svg', attrs, [
          svgEl('rect', { x: 3, y: 5, width: 18, height: 14, rx: 2 }),
          svgEl('circle', { cx: 9, cy: 10, r: 1.5 }),
          svgEl('path', { d: 'M21 16l-5-5-4 4-2-2-5 5' })
        ]);
      }
      if (type === 'letter') {
        return svgEl('svg', attrs, [
          svgEl('rect', { x: 3, y: 5, width: 18, height: 14, rx: 2 }),
          svgEl('polyline', { points: '3 7 12 13 21 7' })
        ]);
      }
      if (type === 'dua') {
        return svgEl('svg', attrs, [
          svgEl('path', { d: 'M12 21s-7-4.4-9-9.2C1.6 8.3 3.8 5 7.2 5c1.9 0 3.6 1 4.8 2.6C13.2 6 14.9 5 16.8 5 20.2 5 22.4 8.3 21 11.8 19 16.6 12 21 12 21Z' })
        ]);
      }
      return svgEl('svg', attrs, [
        svgEl('path', { d: 'M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z' }),
        svgEl('circle', { cx: 12, cy: 10, r: 3 })
      ]);
    };

    const dockItems = [
      { id: 'sec-dates', label: isUr ? 'تاریخیں' : 'Dates', icon: 'dates' },
      { id: 'sec-letter', label: isUr ? 'دعوت' : 'Invite', icon: 'letter' },
      { id: 'sec-evenings', label: isUr ? 'تقریبات' : te.events.length > 1 ? 'Events' : 'Evening', icon: 'events' },
      { id: 'sec-dua', label: isUr ? 'دعا' : 'Dua', icon: 'dua' }
    ];

    const getSecTop = (sec) => {
      if (!sec || !viewportEl) return 0;
      return sec.getBoundingClientRect().top - viewportEl.getBoundingClientRect().top + viewportEl.scrollTop;
    };

    const dockBtns = dockItems.map((item) =>
      el(
        'button',
        {
          type: 'button',
          className: 'journey-dock-btn',
          'data-target': item.id,
          onClick: () => {
            const target = document.getElementById(item.id);
            if (target && viewportEl) {
              target.querySelectorAll('.fade-in-up').forEach((n) => n.classList.add('visible'));
              viewportEl.scrollTo({ top: Math.max(0, getSecTop(target) - 6), behavior: 'smooth' });
              lastActiveDockId = item.id;
              dockBtns.forEach((b) => {
                const isAct = b.getAttribute('data-target') === item.id;
                b.classList.toggle('active', isAct);
                b.setAttribute('aria-current', isAct ? 'location' : 'false');
              });
              setTimeout(revealVisibleFadeNodes, 250);
            }
          }
        },
        [buildDockIcon(item.icon), el('span', { textContent: item.label })]
      )
    );
    const journeyDock = el('nav', { className: 'journey-dock', 'aria-label': isUr ? 'دعوت نامے کے حصے' : 'Invitation sections' }, dockBtns);
    toastEl = el('div', { className: 'royal-toast', role: 'status', 'aria-live': 'polite' });

    let scrollRafPending = false;
    let lastDockVisible = false;
    let lastBarVisible = false;
    let lastActiveDockId = '';

    const syncScrollState = () => {
      if (!viewportEl) return;
      const st = viewportEl.scrollTop;
      const maxScroll = Math.max(1, viewportEl.scrollHeight - viewportEl.clientHeight);
      const ratio = Math.min(1, Math.max(0, st / maxScroll));
      progressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;

      const showDock = state.isRevealed && st > 180;
      if (showDock !== lastDockVisible) {
        lastDockVisible = showDock;
        journeyDock.classList.toggle('visible', showDock);
      }
      const showBar = state.isRevealed && st > 40;
      if (showBar !== lastBarVisible) {
        lastBarVisible = showBar;
        progressBar.classList.toggle('visible', showBar);
      }

      let activeId = dockItems[0].id;
      if (st >= maxScroll - 64) {
        activeId = dockItems[dockItems.length - 1].id;
      } else {
        const probeOffset = viewportEl.clientHeight * 0.45;
        for (let i = 0; i < dockItems.length; i++) {
          const sec = document.getElementById(dockItems[i].id);
          if (sec && st + probeOffset >= getSecTop(sec) - 18) {
            activeId = dockItems[i].id;
          }
        }
      }
      if (activeId !== lastActiveDockId) {
        lastActiveDockId = activeId;
        dockBtns.forEach((b) => {
          const isAct = b.getAttribute('data-target') === activeId;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-current', isAct ? 'location' : 'false');
        });
        atelierChapterBtns.forEach((b) => {
          const isAct = b.getAttribute('data-target') === activeId;
          b.classList.toggle('active', isAct);
          b.setAttribute('aria-current', isAct ? 'location' : 'false');
        });
      }
      revealVisibleFadeNodes();
    };

    // Wide-screen Editorial Couture Atelier Companion Panel (>= 1060px only)
    const atelierChapters = [
      { id: 'sec-dates', num: '01', title: isUr ? 'یادگار تاریخیں' : 'Save the Dates', sub: isUr ? '۳۰ جنوری – ۱ فروری ۲۰۲۷' : '30 Jan – 1 Feb 2027' },
      { id: 'sec-letter', num: '02', title: isUr ? 'دعوت نامہ' : 'The Invitation', sub: isUr ? 'اہلِ خانہ کی جانب سے' : 'From Our Families' },
      { id: 'sec-evenings', num: '03', title: isUr ? 'تقریبات کی تفصیلات' : 'The Evenings', sub: isUr ? 'مہندی · بارات · ولیمہ' : 'Mehndi · Baraat · Walima' },
      { id: 'sec-dua', num: '04', title: isUr ? 'دعائے خیر' : 'Closing Dua', sub: isUr ? 'برکتیں اور دعائیں' : 'Quranic Blessing & Duas' }
    ];

    const atelierChapterBtns = atelierChapters.map((ch) =>
      el(
        'button',
        {
          type: 'button',
          className: 'atelier-chapter-btn',
          'data-target': ch.id,
          onClick: () => {
            if (!state.isRevealed) {
              triggerBtn.click();
              setTimeout(() => {
                const target = document.getElementById(ch.id);
                if (target && viewportEl) {
                  target.querySelectorAll('.fade-in-up').forEach((n) => n.classList.add('visible'));
                  viewportEl.scrollTo({ top: Math.max(0, getSecTop(target) - 6), behavior: 'smooth' });
                }
              }, 1680);
              return;
            }
            const target = document.getElementById(ch.id);
            if (target && viewportEl) {
              target.querySelectorAll('.fade-in-up').forEach((n) => n.classList.add('visible'));
              viewportEl.scrollTo({ top: Math.max(0, getSecTop(target) - 6), behavior: 'smooth' });
            }
          }
        },
        [
          el('span', { className: 'atelier-ch-num', textContent: ch.num }),
          el('span', { className: 'atelier-ch-copy' }, [
            el('span', { className: 'atelier-ch-title', textContent: ch.title }),
            el('span', { className: 'atelier-ch-sub', textContent: ch.sub })
          ]),
          el('span', { className: 'atelier-ch-arrow', 'aria-hidden': 'true', textContent: isUr ? '‹' : '›' })
        ]
      )
    );

    const atelierAudioBtn = el('button', {
      type: 'button',
      className: 'atelier-util-btn',
      textContent: isUr ? '♪ موسیقی' : '♪ Sound',
      onClick: () => {
        triggerHaptic(10);
        toggleAudio();
      }
    });
    controlsRefs.atelierAudioBtn = atelierAudioBtn;
    updateControlsUI();

    const atelierCompanion = el('aside', { className: 'atelier-companion', 'aria-label': isUr ? 'دعوت نامے کا خلاصہ' : 'Invitation companion' }, [
      el('div', { className: 'atelier-crest-badge', 'aria-hidden': 'true' }, [
        el('span', { textContent: 'H & J' })
      ]),
      el('p', {
        className: 'atelier-kicker',
        textContent: isUr ? '✦ شاہی دعوت نامہ · لاہور ✦' : '✦ ROYAL WEDDING SUITE · LAHORE ✦'
      }),
      el('h2', {
        className: 'atelier-heading',
        textContent: isUr ? 'اہلِ خانہ حافظ تنویر حسین' : 'Hafiz Tanveer Hussain Family'
      }),
      el('p', {
        className: 'atelier-subline',
        textContent: isUr ? '۳۰ و ۳۱ جنوری · ۱ فروری ۲۰۲۷' : '30 & 31 January · 1 February 2027'
      }),
      el('nav', { className: 'atelier-chapters', 'aria-label': isUr ? 'ابواب' : 'Suite chapters' }, atelierChapterBtns),
      el('div', { className: 'atelier-primary-actions' }, [
        el('button', {
          type: 'button',
          className: 'atelier-cta-gold',
          textContent: isUr ? '✦ شرکت کی تصدیق (RSVP)' : '✦ Confirm RSVP',
          onClick: () => openRsvpModal()
        }),
        el('button', {
          type: 'button',
          className: 'atelier-cta-ghost',
          textContent: isUr ? '↓ تمام تاریخیں (.ics)' : '↓ Save All (.ics)',
          onClick: () =>
            downloadIcsFile(
              cfg.events.map((e) => e.calendarEvent),
              'hafiz-tanveer-hussain-wedding.ics',
              isUr ? 'تمام تقریبات محفوظ ہو گئیں ✦' : 'All ceremonies saved (.ics) ✦'
            )
        })
      ]),
      el('div', { className: 'atelier-util-row' }, [
        el('button', {
          type: 'button',
          className: 'atelier-util-btn',
          textContent: isUr ? 'English' : 'اردو میں دیکھیں',
          onClick: () => langBtn.click()
        }),
        el('button', {
          type: 'button',
          className: 'atelier-util-btn',
          textContent: isUr ? 'شیئر کریں' : 'Share Link',
          onClick: () => shareInvitation(cfg, isUr)
        }),
        atelierAudioBtn,
        el('button', {
          type: 'button',
          className: 'atelier-util-btn',
          textContent: isUr ? '↺ لفافہ دوبارہ کھولیں' : '↺ Replay Seal',
          onClick: () => {
            state.isOpening = false;
            state.isAwake = false;
            state.doorsOpen = false;
            state.isRevealed = false;
            renderCardContent();
          }
        })
      ])
    ]);

    viewportEl.addEventListener(
      'scroll',
      () => {
        if (scrollRafPending) return;
        scrollRafPending = true;
        requestAnimationFrame(() => {
          scrollRafPending = false;
          syncScrollState();
        });
      },
      { passive: true }
    );

    const hintChildren = [
      el('span', { className: 'hint-star', textContent: '✦', 'aria-hidden': 'true' }),
      el('b', { textContent: isUr ? 'اہلِ خانہ حافظ تنویر حسین' : 'Hafiz Tanveer Hussain Family' }),
      isUr ? ' \u00A0·\u00A0 تقریباتِ شادی' : ` \u00A0·\u00A0 ${cfg.hintLabel}`,
      el('span', { className: 'hint-star', textContent: '✦', 'aria-hidden': 'true' })
    ];

    const stage = el('div', { className: 'demo-stage', 'data-stage-theme': activeBandTheme }, [
      el('div', { className: 'atelier-shell' }, [
        atelierCompanion,
        el('div', { className: 'demo-device' }, [
          el('div', { className: 'demo-screen', id: 'screen', 'data-theme': cfg.primaryTheme }, [
            progressBar,
            floatingControls,
            viewportEl,
            journeyDock,
            toastEl
          ])
        ])
      ]),
      el('p', { className: 'demo-hint' }, hintChildren),
      rsvpDialog
    ]);
    stageEl = stage;

    root.innerHTML = '';
    root.appendChild(stage);

    attachSoftTilt(calStage.querySelector('.royal-cal-stand'), 3.2);
    attachSoftTilt(eveningCardWrap, 2.6);

    initPalaceDoors(entranceEl, triggerBtn, fxCanvas, cfg.primaryTheme);
    initRoyalFlipCalendar(
      calendarCountdownEl,
      calUpperStage,
      calStage,
      calDeck,
      calFxCanvas,
      sd.weekdays,
      sd.events,
      sd.dateFooter,
      cfg.primaryTheme,
      (evIdx) => {
        if (selectEveningTab) selectEveningTab(evIdx, false);
        const evSec = document.getElementById('sec-evenings');
        if (evSec && viewportEl) {
          evSec.querySelectorAll('.fade-in-up').forEach((n) => n.classList.add('visible'));
          viewportEl.scrollTo({ top: Math.max(0, getSecTop(evSec) - 4), behavior: 'smooth' });
          setTimeout(revealVisibleFadeNodes, 250);
        }
      }
    );
    setTimeout(setupScrollObserver, 80);
  }

  function scheduleBackgroundWarmup() {
    const cfg = getEventConfig(state.inviteCode);
    if (!cfg) return;

    // 1. Prioritize the courtyard background right behind the doors
    prefetchImage(ASSETS.night, true);

    // 2. Warm up audio quietly right after first paint so music starts seamlessly on open
    setTimeout(() => {
      if (audioEl && audioEl.preload === 'none') {
        audioEl.preload = 'auto';
      }
    }, 350);

    // 3. Prefetch below-the-fold images gently during idle time
    setTimeout(runIdleDeferredPrefetch, 1100);
  }

  function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      return;
    }
    const doReg = () => {
      setTimeout(() => {
        navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {});
      }, 450);
    };
    if (document.readyState === 'complete') doReg();
    else window.addEventListener('load', doReg, { once: true });
  }

  window.addEventListener('DOMContentLoaded', () => {
    bindBackgroundAudioGuard();
    renderCardContent();
    scheduleBackgroundWarmup();
    registerServiceWorker();
  });

  window.addEventListener('popstate', () => {
    state.inviteCode = detectInviteCode();
    state.isOpening = false;
    state.isAwake = false;
    state.doorsOpen = false;
    state.isRevealed = false;
    state.eveningTab = 0;
    state.venueTab = 0;
    renderCardContent();
    scheduleBackgroundWarmup();
  });
})();
