import { For } from "solid-js";

const networks = [
  { name: "polkadot", color: "#e6007a", url: "https://polkadot.com" },
  { name: "kusama", color: "#000000", url: "https://kusama.network" },
  { name: "penumbra", color: "#8b5cf6", url: "https://penumbra.zone" },
  { name: "zcash", color: "#f4b728", url: "https://z.cash" },
  { name: "noble", color: "#4a90d9", url: "https://nobleassets.xyz" },
  { name: "osmosis", color: "#5e12a0", url: "https://osmosis.zone" },
  { name: "celestia", color: "#7b2bf9", url: "https://celestia.org" },
];

export default function Networks() {
  return (
    <section id="networks" class="py-20 section-container">
      <h2 class="text-xl font-semibold text-gold mb-8">supported networks</h2>
      <div class="flex flex-wrap gap-3">
        <For each={networks}>
          {(n) => (
            <a href={n.url} target="_blank" rel="noopener" class="card flex items-center gap-3 py-3 px-4 hover:border-gold transition-colors">
              <span class="w-3 h-3 rounded-full flex-shrink-0" style={{ background: n.color }} />
              <span class="text-sm">{n.name}</span>
            </a>
          )}
        </For>
      </div>
      <p class="text-dim text-xs mt-6 leading-relaxed">
        substrate chains can be added dynamically via QR metadata updates (hydration).
        scan a chain spec QR code from your hot wallet to add any substrate-based network.
      </p>
    </section>
  );
}
