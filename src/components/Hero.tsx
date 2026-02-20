import { RELEASE, EXTENSION } from "../data";

export default function Hero() {
  return (
    <section class="pt-32 pb-20 section-container text-center">
      <h1 class="text-3xl md:text-4xl font-semibold text-gold leading-tight">
        turn your spare phone into
        <br />a cold-signing wallet
      </h1>
      <p class="mt-4 text-dim max-w-xl mx-auto text-sm leading-relaxed">
        zafu zigner is an air-gapped transaction signer for polkadot, penumbra,
        zcash, and other networks. keys never leave the device.
      </p>
      <div class="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
        <a href={RELEASE} class="btn-primary">
          <span class="i-carbon-download text-lg" />
          download APK
        </a>
        <a href={EXTENSION} class="btn-outline">
          <span class="i-carbon-extension text-lg" />
          zafu extension
        </a>
      </div>
    </section>
  );
}
