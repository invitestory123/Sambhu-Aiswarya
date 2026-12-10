import { Calendar, CalendarPlus, Clock, MapPin, Navigation, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { wedding } from "./data";
import { Reveal, Ornament } from "./Reveal";

function icsStamp(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function downloadIcs({
  filename,
  summary,
  location,
  description,
  startLine,
  endLine,
}: {
  filename: string;
  summary: string;
  location: string;
  description: string;
  startLine: string;
  endLine: string;
}) {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invite//EN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}-${filename}@wedding`,
    `DTSTAMP:${icsStamp(new Date().toISOString())}`,
    startLine,
    endLine,
    `SUMMARY:${summary}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

function addWeddingToCalendar() {
  downloadIcs({
    filename: "sambhu-aiswarya-wedding.ics",
    summary: `${wedding.groom.name} & ${wedding.bride.name} — Wedding`,
    location: `${wedding.venue.name}, ${wedding.venue.address}`,
    description: `Muhurtham: ${wedding.timeLabel} (${wedding.malayalamDate}). With love, we invite you to our wedding.`,
    startLine: `DTSTART:${icsStamp(wedding.dateISO)}`,
    endLine: `DTEND:${icsStamp(wedding.endISO)}`,
  });
}

function addReceptionToCalendar() {
  downloadIcs({
    filename: "sambhu-aiswarya-reception.ics",
    summary: `${wedding.groom.name} & ${wedding.bride.name} — Wedding Reception`,
    location: `${wedding.reception.venue.name}, ${wedding.reception.venue.address}`,
    description: "With love, we invite you to celebrate our wedding reception.",
    startLine: `DTSTART;VALUE=DATE:${wedding.reception.icsStartDate}`,
    endLine: `DTEND;VALUE=DATE:${wedding.reception.icsEndDate}`,
  });
}

const weddingRows = [
  { icon: Sparkles, label: "The Ceremony", value: wedding.muhurthamLabel },
  { icon: Calendar, label: "Date", value: `${wedding.dateLabel} · ${wedding.malayalamDate}` },
  { icon: Clock, label: "Muhoortham", value: wedding.timeLabel },
  { icon: MapPin, label: "Venue", value: wedding.venue.name },
];

const receptionRows = [
  { icon: Sparkles, label: "The Celebration", value: "Wedding Reception" },
  { icon: Calendar, label: "Date", value: wedding.reception.dateLabel },
  { icon: MapPin, label: "Venue", value: wedding.reception.venue.name },
];

function VenueCard({
  label,
  name,
  address,
  mapUrl,
  delay = 0.16,
}: {
  label: string;
  name: string;
  address: string;
  mapUrl: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <div className="border-gold/30 bg-card shadow-luxe mt-6 overflow-hidden rounded-[2rem] border">
        <div className="relative">
          <img
            src="https://media.invitestory.in/kerala-sands/images/map-preview.jpg"
            alt={`Map to ${name}`}
            loading="lazy"
            width={1024}
            height={768}
            className="h-44 w-full object-cover"
          />
          <div className="from-card absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
          <span className="border-gold/40 bg-emerald-ink/85 text-gold-soft absolute top-4 left-4 rounded-full border px-3 py-1 text-[0.55rem] tracking-[0.3em] uppercase backdrop-blur-sm">
            {label}
          </span>
        </div>
        <div className="px-6 pt-2 pb-6 text-center">
          <p className="text-primary text-xl">{name}</p>
          <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{address}</p>
          <motion.a
            whileTap={{ scale: 0.97 }}
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
            className="border-gold/50 text-primary hover:bg-secondary mt-5 inline-flex items-center justify-center gap-2 rounded-full border px-7 py-3.5 text-xs tracking-[0.3em] uppercase transition-colors"
          >
            <Navigation className="h-4 w-4" />
            Get directions
          </motion.a>
        </div>
      </div>
    </Reveal>
  );
}

export function EventDetails() {
  return (
    <section className="relative px-5 py-20">
      <div className="mx-auto max-w-md">
        <Reveal className="text-center">
          <Ornament label="When & Where" />
          <h2 className="text-primary mt-5 text-4xl font-light">The celebration</h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="border-gold/30 bg-card shadow-luxe mt-8 overflow-hidden rounded-[2rem] border">
            <div className="from-primary to-emerald-ink bg-gradient-to-br px-6 py-7 text-center">
              <p className="text-gold/80 text-[0.6rem] tracking-[0.45em] uppercase">
                The Marriage · Save the date
              </p>
              <p className="text-ivory font-display mt-2 text-5xl font-light">
                {wedding.dayNumber}
              </p>
              <p className="text-ivory/85 text-sm tracking-[0.35em] uppercase">
                {wedding.monthYear}
              </p>
              <p className="text-gold-soft/75 mt-2 text-[0.65rem] tracking-[0.25em] uppercase">
                {wedding.malayalamDate}
              </p>
            </div>

            <div className="divide-gold/15 divide-y">
              {weddingRows.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 px-6 py-4">
                  <span className="bg-secondary text-primary grid h-10 w-10 shrink-0 place-items-center rounded-full">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-muted-foreground text-[0.6rem] tracking-[0.3em] uppercase">
                      {label}
                    </p>
                    <p className="text-foreground text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 pt-2 pb-6">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={addWeddingToCalendar}
                className="from-primary to-emerald-ink text-ivory shadow-gold flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r py-4 text-xs tracking-[0.3em] uppercase"
              >
                <CalendarPlus className="h-4 w-4" />
                Add wedding to calendar
              </motion.button>
            </div>
          </div>
        </Reveal>

        <VenueCard
          label="Marriage Venue"
          name={wedding.venue.name}
          address={wedding.venue.address}
          mapUrl={wedding.venue.mapUrl}
          delay={0.14}
        />

        <Reveal delay={0.18}>
          <div className="border-gold/30 bg-card shadow-luxe mt-8 overflow-hidden rounded-[2rem] border">
            <div className="from-emerald-ink to-primary bg-gradient-to-br px-6 py-7 text-center">
              <p className="text-gold/80 text-[0.6rem] tracking-[0.45em] uppercase">
                The Reception
              </p>
              <p className="text-ivory font-display mt-2 text-5xl font-light">
                {wedding.reception.dayNumber}
              </p>
              <p className="text-ivory/85 text-sm tracking-[0.35em] uppercase">
                {wedding.reception.monthYear}
              </p>
            </div>

            <div className="divide-gold/15 divide-y">
              {receptionRows.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 px-6 py-4">
                  <span className="bg-secondary text-primary grid h-10 w-10 shrink-0 place-items-center rounded-full">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-muted-foreground text-[0.6rem] tracking-[0.3em] uppercase">
                      {label}
                    </p>
                    <p className="text-foreground text-sm">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 pt-2 pb-6">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={addReceptionToCalendar}
                className="from-primary to-emerald-ink text-ivory shadow-gold flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r py-4 text-xs tracking-[0.3em] uppercase"
              >
                <CalendarPlus className="h-4 w-4" />
                Add reception to calendar
              </motion.button>
            </div>
          </div>
        </Reveal>

        <VenueCard
          label="Reception Venue"
          name={wedding.reception.venue.name}
          address={wedding.reception.venue.address}
          mapUrl={wedding.reception.venue.mapUrl}
          delay={0.22}
        />
      </div>
    </section>
  );
}
