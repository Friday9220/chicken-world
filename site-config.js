// Chicken World – fælles indstillinger for hjemmesiden.
// Ret åbningstider, levering og telefon her; menuen og forsiden bruger dem.
window.CW_CONFIG = {
  // Forbindelse til ordre-databasen (Supabase).
  // Nøglen er den offentlige "publishable"/"anon"-nøgle; den må gerne stå i koden.
  // Står felterne tomme, bliver kunden bedt om at ringe bestillingen ind.
  supabaseUrl: 'https://hxigjbaqfzepcefshsvm.supabase.co',
  supabaseKey: 'sb_publishable_XxlU3V4Riwzr4YhROSXuSg_L6ofND4I',

  name: 'Chicken World',
  phone: '21 98 88 50',
  phoneHref: 'tel:+4521988850',
  address: 'Banegårdspladsen 13, 8850 Bjerringbro',

  // Åbningstider pr. ugedag (0 = søndag). null = lukket. Tider i hele timer.
  hours: {
    0: [15, 20],
    1: [10, 20], 2: [10, 20], 3: null, 4: [10, 20],
    5: [10, 20],
    6: [12, 20]
  },
  // Særlige åbningstider på enkelte datoer ("ÅÅÅÅ-MM-DD": [fra, til] eller null = lukket). Går forud for "hours".
  specialHours: {
    '2026-11-08': [16, 20], // søndag 8. november: åbent for bestilling kl. 16–20
    '2026-11-15': [16, 20], // søndag 15. november: åbent kl. 16–20
    // Jul og nytår
    '2026-12-23': [10, 20], // onsdag 23. december: åbent
    '2026-12-24': null,     // juleaften: lukket
    '2026-12-26': null,     // 2. juledag (lørdag 26. december): lukket
    '2026-12-30': null,     // onsdag 30. december: lukket
    '2026-12-31': null,     // nytårsaften: lukket
    '2027-01-01': [10, 21]  // nytårsdag: åbent 10–21
  },
  // Onlinebestilling lukker så mange minutter før lukketid
  lastOrderMinutes: 15,
  // Hvor lang tid køkkenet ca. skal bruge
  prepMinutes: 20,

  // Frokosttilbud kan kun bestilles i dette tidsrum (hverdage – onsdag er lukket)
  lunch: { days: [1, 2, 4, 5], from: 10, to: 16 },

  // Levering kan kun ske mellem kl. from og to (hele timer) på alle åbne dage – dog senest lastOrderMinutes
  // før lukketid. Afhentning følger de normale åbningstider. Databasen tjekker også tidsrummet
  // (supabase/opdatering-levering-17-20.sql), så ret begge steder, hvis tiderne ændres.
  // Levering: fee kr under freeFrom kr (gratis fra freeFrom). Over baseKm km fra butikken lægges perKm kr
  // på for hver km ud over baseKm – talt både ud og hjem. km = længste afstand vi leverer til.
  // Levering er gratis (fee 0) – kun kørselstillæg: perKm kr pr. km ud over baseKm, talt ud og hjem.
  // minOrder: levering kræver køb af mad for mindst så mange kr. Vil I have gebyr igen: sæt fee (og evt. freeFrom).
  delivery: { from: 17, to: 20, fee: 0, freeFrom: 0, minOrder: 250, baseKm: 5, perKm: 5, roundTrip: true, km: 15, minutes: 45 }
};
