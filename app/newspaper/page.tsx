const stories = [
  ["news-sea", "Secrets in the mud", "A student study of how Indonesian mangroves store carbon compares data from 12 sites and looks for gaps in soil-carbon coverage. Research is in progress."],
  ["news-space", "Orbits around the abyss", "A self-directed study of black holes, with a Python simulation of orbits around a Schwarzschild black hole."],
  ["news-lab", "Clues in the cell", "A review of more than 15 papers on cancer biomarkers, with the findings presented to the group."],
];

export default function Newspaper() {
  return (
    <main className="px-3 py-24">
      <article className="paper">
        <p className="rule">Vol. I · Special research edition · Price: one curious mind</p>
        <h1>The Perihelion Post</h1>
        <h2>The exploring universe</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {stories.map(([img, title, text]) => (
            <section key={img}>
              <div className="print" style={{ backgroundImage: `url(/photos/${img}.jpg)` }} />
              <h3>{title}</h3>
              <p>{text}</p>
            </section>
          ))}
        </div>
        <p className="rule">Also inside: PETA AIR, a water safety and flood mapping app, takes 1st Place at Gemini AI Camp.</p>
      </article>
    </main>
  );
}
