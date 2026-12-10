export interface PersonDetails {
  name: string;
  fullName: string;
  line: string;
  note?: string;
  image: string;
}

export const wedding = {
  groom: {
    name: "Sambhu",
    fullName: "Sambhu Prasad A R",
    line: "Son of Mr. Anilkumar & Mrs. Rajaniani",
    image: "https://media.invitestory.in/kerala-sands/images/groom.png",
  } satisfies PersonDetails,
  bride: {
    name: "Aiswarya",
    fullName: "Aiswarya O M",
    line: "Daughter of Mr. Omanakuttan M R & Mrs. Pankajam K V",
    image: "https://media.invitestory.in/kerala-sands/images/bride.png",
  } satisfies PersonDetails,
  // Sunday, 18 April 2027, 12:05 PM IST (Medam 4, 1202 ME)
  dateISO: "2027-04-18T12:05:00+05:30",
  endISO: "2027-04-18T13:30:00+05:30",
  shortDate: "18 · 04 · 2027",
  dayNumber: "18",
  monthYear: "April 2027",
  malayalamDate: "Kollavarsham 1202 · Medam 4",
  dateLabel: "Sunday, 18 April 2027",
  timeLabel: "12:05 PM – 12:35 PM",
  muhurthamLabel: "Muhurtham · 12:05 PM – 12:35 PM",
  cityLabel: "Pathanamthitta, Kerala",
  venue: {
    name: "M Convention Centre",
    address:
      "Kaipattoor – Konni Road, Near Village Office, Vallicode, Pathanamthitta, Kerala 689648",
    mapUrl: "https://maps.app.goo.gl/Jq1ZN4GpFisPEu2p9?g_st=aw",
  },
  reception: {
    dateLabel: "Monday, 19 April 2027",
    dayNumber: "19",
    monthYear: "April 2027",
    icsStartDate: "20270419",
    icsEndDate: "20270420",
    venue: {
      name: "MT Hall",
      address: "Pazhakutty, Nedumangad, Thiruvananthapuram, Kerala 695561",
      mapUrl: "https://share.google/62cPQXIiN8Kdwk9dC",
    },
  },
  music: {
    title: "",
    // Place an audio file at public/audio/song.mp3 and set src to "./audio/song.mp3"
    src: "",
  },
};
