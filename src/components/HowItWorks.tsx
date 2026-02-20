const steps = [
  {
    n: "1",
    title: "install & go offline",
    desc: "install the APK on a spare android phone. enable airplane mode permanently — the device becomes your cold signer.",
  },
  {
    n: "2",
    title: "create keys",
    desc: "generate seed phrases and derive accounts on the air-gapped device. back up seeds securely offline.",
  },
  {
    n: "3",
    title: "scan QR to sign",
    desc: "use the zafu browser extension to build transactions. scan QR codes between devices to sign without ever going online.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" class="py-20 section-container">
      <h2 class="text-xl font-semibold text-gold mb-8">how it works</h2>
      <div class="grid sm:grid-cols-3 gap-4">
        {steps.map((s) => (
          <div class="card">
            <span class="text-gold font-semibold text-2xl">{s.n}</span>
            <h3 class="text-sm font-semibold mt-3 mb-2">{s.title}</h3>
            <p class="text-dim text-sm leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
