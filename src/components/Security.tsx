import { For } from "solid-js";

const devices = [
  { name: "pixel 8+", detail: "titan M2 via android StrongBox" },
  { name: "samsung", detail: "knox secure processor" },
  { name: "iOS", detail: "keychain backed by secure enclave" },
];

const caveats = [
  "a compromised build toolchain (verify checksums)",
  "physical access to an unlocked device without secure element",
  "a user who approves a transaction without reading it",
];

export default function Security() {
  return (
    <section id="security" class="py-20 section-container">
      <h2 class="text-xl font-semibold text-gold mb-8">hardware security</h2>

      <div class="card mb-4">
        <h3 class="text-sm font-semibold mb-3">secure element integration</h3>
        <p class="text-dim text-sm leading-relaxed mb-4">
          on devices with a hardware security module, seed encryption keys are
          generated and stored inside the chip - they never exist in main memory.
        </p>
        <div class="space-y-2 text-sm">
          <For each={devices}>
            {(d) => (
              <div class="flex items-start gap-3">
                <span class="text-gold">·</span>
                <span>
                  <span class="text-text">{d.name}</span>{" "}
                  <span class="text-dim"> - {d.detail}</span>
                </span>
              </div>
            )}
          </For>
        </div>
        <p class="text-dim text-sm mt-4 leading-relaxed">
          zigner reports the detected security level in settings.
          recommended device: pixel 8+ running GrapheneOS.
        </p>
      </div>

      <div class="card">
        <h3 class="text-sm font-semibold mb-3">threat model</h3>
        <p class="text-dim text-sm leading-relaxed mb-3">
          the signing device is never connected to any network after initial setup.
          all key material is generated on-device. the only output channel is the screen.
        </p>
        <p class="text-dim text-sm leading-relaxed mb-2">
          zigner does <span class="text-text">not</span> protect against:
        </p>
        <div class="space-y-1 text-dim text-sm">
          <For each={caveats}>
            {(c) => (
              <div class="flex items-start gap-3">
                <span class="text-gold">·</span>
                <span>{c}</span>
              </div>
            )}
          </For>
        </div>
      </div>
    </section>
  );
}
