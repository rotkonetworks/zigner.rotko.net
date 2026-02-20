import { For } from "solid-js";

const features = [
  {
    icon: "i-carbon-wifi-off",
    title: "air-gapped signing",
    desc: "device stays offline. transactions are passed via QR codes - no bluetooth, no wifi, no USB.",
  },
  {
    icon: "i-carbon-network-3",
    title: "multi-chain",
    desc: "supports polkadot, kusama, penumbra, zcash, and substrate-based chains out of the box.",
  },
  {
    icon: "i-carbon-locked",
    title: "seed management",
    desc: "create, back up, and manage multiple seed phrases. keys are derived on-device and never exported.",
  },
  {
    icon: "i-carbon-code",
    title: "open source",
    desc: "fully auditable code. fork of polkadot vault, maintained by rotko networks.",
  },
];

export default function Features() {
  return (
    <section id="features" class="py-20 section-container">
      <h2 class="text-xl font-semibold text-gold mb-8">features</h2>
      <div class="grid sm:grid-cols-2 gap-4">
        <For each={features}>
          {(f) => (
            <div class="card">
              <span class={`${f.icon} text-gold text-xl mb-3`} />
              <h3 class="text-sm font-semibold mb-2">{f.title}</h3>
              <p class="text-dim text-sm leading-relaxed">{f.desc}</p>
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
