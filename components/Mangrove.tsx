const layers = [
  { name: "From orbit", color: "#0E1730", text: "Indonesia has some of the largest mangrove forests on Earth." },
  { name: "Canopy", color: "#1F5C4A", text: "Leaves take in carbon dioxide as the trees grow." },
  { name: "Trunks and roots", color: "#1D4E5F", text: "Wood and roots hold carbon, and roots help trap sediment." },
  { name: "Soil", color: "#4A3526", text: "In many mangroves, most of the stored carbon is down here." },
  { name: "My research", color: "#22345C", text: "I am comparing carbon-stock data across 12 mangrove sites and looking for gaps in soil-carbon coverage. Research in progress." },
];

export default function Mangrove() {
  return (
    <div className="mt-8 overflow-hidden rounded">
      <p className="bg-[#0E1730] p-3 text-center text-sm">Scroll to dive ↓</p>
      {layers.map((l) => (
        <section key={l.name} className="flex min-h-[60vh] flex-col justify-center p-8" style={{ background: l.color }}>
          <h2 className="text-3xl text-aurora">{l.name}</h2>
          <p className="mt-3">{l.text}</p>
        </section>
      ))}
    </div>
  );
}
