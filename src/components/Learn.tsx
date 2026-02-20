import { For, createSignal, Show } from "solid-js";
import { REPO } from "../data";

interface Entry {
  q: string;
  a: string;
}

const faqs: Entry[] = [
  {
    q: "how do i set up a phone for zigner?",
    a: "factory reset a spare android phone, install the zigner APK via USB, then enable airplane mode permanently. the device should never connect to any network again. see the installation guide above for the full walkthrough.",
  },
  {
    q: "how do i sign a transaction?",
    a: "build the transaction on your hot wallet (zafu extension, prax, or polkadot.js). it displays a QR code. open zigner's scanner on the air-gapped device, scan the QR, review the transaction details, and approve. zigner shows a signed QR code - scan it back with your hot wallet to broadcast.",
  },
  {
    q: "does zigner have to be air-gapped?",
    a: "no. zigner works online too. in that mode you skip the airplane mode step and use the phone as a regular signer. you lose the air-gap guarantee but you're still trusting your phone's security model, which on modern android (StrongBox, verified boot, per-app sandboxing) is typically stronger than a desktop OS. this is a practical middle ground if you don't have a spare device.",
  },
  {
    q: "how does an offline device communicate with the outside world?",
    a: "only through QR codes displayed on-screen and scanned by the camera. there is no bluetooth, wifi, USB data, or NFC involved. the camera reads incoming payloads and the screen is the only output channel.",
  },
  {
    q: "how can i add a new network?",
    a: "substrate-based chains can be added dynamically. scan a trusted chain spec QR code with zigner to add the network, then scan the metadata QR fountain to load its runtime metadata. penumbra, zcash, and cosmos chains are built-in and don't require this step.",
  },
  {
    q: "when do i need to update metadata?",
    a: "in three situations: when you want to sign a transaction on a chain for the first time, when you add a new chain, or when a chain's runtime version upgrades. if zigner can't decode a transaction, it will tell you - that means the metadata needs updating.",
  },
  {
    q: "how do i update metadata for a network?",
    a: "generate a fresh metadata QR fountain from the metadata portal or your hot wallet. open the scanner in zigner and hold steady while the animated QR loads - a progress bar shows completion. review the metadata version and approve.",
  },
  {
    q: "can i trust any metadata source?",
    a: "no. only scan chain specs and metadata from sources you explicitly trust. malicious metadata could misrepresent transaction details and lead to loss of funds. verify the issuer shown on the approval screen before accepting.",
  },
  {
    q: "how do i restore my account on a new device?",
    a: "install zigner on the new air-gapped device, select restore from seed phrase, and enter your backed-up words. re-derive accounts for each network using the same derivation paths. your addresses will match the originals.",
  },
  {
    q: "what are derivation paths and why do they matter?",
    a: "each network uses a derivation path like //polkadot or //kusama to generate a unique account from your seed. this means one seed backup covers all your chains, but each chain gets its own independent keypair. you can also add custom paths for additional accounts on the same network.",
  },
  {
    q: "what networks does zigner support?",
    a: "polkadot, kusama, penumbra, zcash, noble, osmosis, celestia, and any substrate-based chain added via metadata QR updates. see the supported networks section for links.",
  },
  {
    q: "how do i update zigner to the latest version?",
    a: "download the new APK from github releases onto your online device. verify the checksum against SHA256SUMS. transfer it to the air-gapped phone via USB cable and install over the existing version. your keys and accounts are preserved across updates.",
  },
  {
    q: "why should i use derived keys?",
    a: "derived keys let you create multiple accounts from a single seed phrase. one secure paper backup protects everything. each derived account is cryptographically independent - compromising one does not expose the others.",
  },
];

export default function Learn() {
  return (
    <section id="learn" class="py-20 section-container">
      <h2 class="text-xl font-semibold text-gold mb-2">learn</h2>
      <p class="text-dim text-sm mb-8">
        frequently asked questions.{" "}
        <a href={`${REPO}/wiki`} target="_blank" rel="noopener" class="gold-link">
          view more on the wiki →
        </a>
      </p>
      <div class="space-y-2">
        <For each={faqs}>
          {(faq) => <FaqItem q={faq.q} a={faq.a} />}
        </For>
      </div>
    </section>
  );
}

function FaqItem(props: Entry) {
  const [open, setOpen] = createSignal(false);

  return (
    <div class="card !p-0">
      <button
        class="w-full text-left px-6 py-4 flex items-center justify-between gap-4"
        onClick={() => setOpen(!open())}
      >
        <span class="text-sm font-semibold">{props.q}</span>
        <span
          class="text-gold text-lg flex-shrink-0 transition-transform"
          classList={{ "rotate-45": open() }}
        >
          +
        </span>
      </button>
      <Show when={open()}>
        <div class="px-6 pb-4">
          <p class="text-dim text-sm leading-relaxed">{props.a}</p>
        </div>
      </Show>
    </div>
  );
}
