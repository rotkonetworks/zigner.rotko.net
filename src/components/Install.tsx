import { For } from "solid-js";
import type { JSX } from "solid-js";

interface Step {
  title: string;
  body: () => JSX.Element;
}

const steps: Step[] = [
  {
    title: "get a dedicated device",
    body: () => (
      <p>
        use a spare android phone - ideally a pixel 8 or newer running
        GrapheneOS for StrongBox hardware security. any android device works,
        but a dedicated device that never goes online is the whole point.
      </p>
    ),
  },
  {
    title: "factory reset",
    body: () => (
      <p>
        go to <span class="text-text">settings → system → reset options →
        erase all data</span>. this clears any previous apps, accounts, or
        network credentials from the device.
      </p>
    ),
  },
  {
    title: "install the APK",
    body: () => (<>
      <p>
        download the latest <span class="text-text">zigner-v*.apk</span> from
        github releases onto another device or computer. transfer it to the
        signer phone via USB cable (no network needed). open the APK and
        install it.
      </p>
      <p class="mt-3">
        if prompted, go to <span class="text-text">settings → security →
        install unknown apps</span> and allow your file manager.
      </p>
    </>),
  },
  {
    title: "go offline permanently",
    body: () => (<>
      <p>
        enable <span class="text-text">airplane mode</span>. then individually
        verify that wifi, bluetooth, NFC, and mobile data are all off. the
        device must never connect to any network again.
      </p>
      <p class="mt-3">
        for maximum security, physically remove the SIM card. on GrapheneOS
        you can also disable the wifi and bluetooth firmware entirely.
      </p>
    </>),
  },
  {
    title: "create your keys",
    body: () => (<>
      <p>
        open zigner and create a new seed phrase. write it down on paper -
        do not screenshot, photograph, or store it digitally. derive accounts
        for the networks you need.
      </p>
      <p class="mt-3">
        you can create multiple seed phrases for different purposes. each
        seed is encrypted on-device (hardware-backed when available).
      </p>
    </>),
  },
  {
    title: "pair with your hot wallet",
    body: () => (<>
      <p>
        export your viewing key from zigner as a QR code. scan it with your
        hot wallet (zafu extension, prax, polkadot.js) on your everyday
        device. the hot wallet can see balances but cannot sign.
      </p>
      <div class="bg-bg border border-border p-4 text-xs mt-3 space-y-1">
        <div><span class="text-text">penumbra</span> <span class="text-dim">→ prax (full viewing key)</span></div>
        <div><span class="text-text">zcash</span> <span class="text-dim">→ zafu or zashi (UFVK via ZIP-316)</span></div>
        <div><span class="text-text">substrate</span> <span class="text-dim">→ polkadot.js</span></div>
      </div>
    </>),
  },
  {
    title: "sign transactions",
    body: () => (
      <p>
        when you want to send a transaction, build it on your hot wallet.
        it shows a QR code. point your signer phone's camera at it.
        review the transaction details on the signer. approve it.
        the signer displays a signed QR code. scan it back with your
        hot wallet to broadcast.
      </p>
    ),
  },
];

export default function Install() {
  return (
    <section id="install" class="py-20 section-container">
      <h2 class="text-xl font-semibold text-gold mb-8">installation guide</h2>
      <div class="space-y-4">
        <For each={steps}>
          {(s, i) => (
            <div class="card text-dim text-sm leading-relaxed">
              <span class="text-gold font-semibold text-lg">{i() + 1}</span>
              <h3 class="text-text text-sm font-semibold mt-2 mb-3">{s.title}</h3>
              {s.body()}
            </div>
          )}
        </For>
      </div>
    </section>
  );
}
