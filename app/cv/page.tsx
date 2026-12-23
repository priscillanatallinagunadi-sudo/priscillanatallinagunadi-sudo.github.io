const sections = [
  {
    title: "Education",
    items: [
      "Sinarmas World Academy, 2026 to present",
      "IPEKA BSD, 2024 to 2026",
      "Anderson School, 2018 to 2024",
    ],
  },
  {
    title: "Research",
    items: [
      "Blue carbon research, Lumiere Research Scholar Program",
      "Climate project with FXB Climate Advocates",
      "Cancer biomarker review, BioBuilders",
    ],
  },
  {
    title: "Leadership",
    items: [
      "Head, Robotics Club",
      "President, Literature Club",
      "Treasurer, Math Club",
      "Treasurer, Student Council (2024 to 2026)",
      "Event organizer, Youth in STEM",
      "Head of Events, INKLUSIO",
    ],
  },
  {
    title: "Selected honors",
    items: [
      "Perfect Scorer, Hong Kong International Science Olympiad (2026)",
      "Gold, International Science Olympiad Challenge (2026)",
      "Silver, Copernicus Physics and Astronomy (2026)",
      "High Honors, Lumiere Essay Contest (2026)",
      "Most Outstanding Delegate, SISKG NEJ MUN (2026)",
    ],
  },
  {
    title: "Skills and languages",
    items: [
      "Python, Arduino, IoT prototyping, data analysis",
      "English, Indonesian, BISINDO",
    ],
  },
];

export default function CV() {
  return (
    <main className="mx-auto max-w-2xl p-6">
      <h1 className="text-4xl">Flight Log</h1>
      {sections.map((s) => (
        <section key={s.title} className="mt-8">
          <h2 className="text-2xl text-signal">{s.title}</h2>
          <ul className="mt-2 list-disc pl-5">
            {s.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}