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
    0: null,
    1: [10, 20], 2: [10, 20], 3: [10, 20], 4: [10, 20],
    5: [10, 20],
    6: [12, 20]
  },
  // Ekstra lukkedage (ferie, helligdage m.m.) som 'ÅÅÅÅ-MM-DD'. Siden viser lukket, og der kan
  // ikke bestilles til de dage. Slet datoen igen bagefter (gamle datoer gør ingen skade).
  closedDates: ['2026-12-24'],

  // Onlinebestilling åbner først kl. orderFrom (hel time), selv om butikken og siden er åben fra 10.
  // Før det kan man se menuen, men ikke bestille. Alle tider til afhentning og levering ligger fra kl. orderFrom.
  // Sæt til null for at kunne bestille i hele åbningstiden igen.
  orderFrom: 16,

  // Onlinebestilling lukker så mange minutter før lukketid
  lastOrderMinutes: 15,
  // Hvor lang tid køkkenet ca. skal bruge
  prepMinutes: 20,

  // Frokosttilbud kan kun bestilles i dette tidsrum (mandag–fredag)
  lunch: { days: [1, 2, 3, 4, 5], from: 10, to: 16 },

  // Levering kan bestilles fra orderFrom til lukketid (dog senest lastOrderMinutes før lukketid).
  // Levering: fee kr under freeFrom kr (gratis fra freeFrom). Over baseKm km fra butikken lægges perKm kr
  // på for hver km ud over baseKm – talt både ud og hjem. km = længste afstand vi leverer til.
  delivery: { fee: 49, freeFrom: 249, baseKm: 5, perKm: 5, roundTrip: true, km: 8, minutes: 45 }
};
