const networks = [
  { name: "polkadot", color: "#e6007a" },
  { name: "kusama", color: "#000000" },
  { name: "penumbra", color: "#8b5cf6" },
  { name: "zcash", color: "#f4b728" },
  { name: "westend", color: "#da68a7" },
  { name: "paseo", color: "#36a3e1" },
];

export default function Networks() {
  return (
    <section id="networks" class="py-20 section-container">
      <h2 class="text-xl font-semibold text-gold mb-8">supported networks</h2>
      <div class="flex flex-wrap gap-3">
        {networks.map((n) => (
          <div class="card flex items-center gap-3 py-3 px-4">
            <span
              class="w-3 h-3 rounded-full flex-shrink-0"
              style={{ background: n.color }}
            />
            <span class="text-sm">{n.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
