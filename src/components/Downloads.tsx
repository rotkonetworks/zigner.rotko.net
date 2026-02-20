const RELEASE = "https://github.com/rotkonetworks/zigner/releases/latest";
const EXTENSION = "https://github.com/rotkonetworks/zafu/releases/latest";

export default function Downloads() {
  return (
    <section id="downloads" class="py-20 section-container">
      <h2 class="text-xl font-semibold text-gold mb-8">downloads</h2>

      <div class="grid sm:grid-cols-2 gap-4">
        <div class="card">
          <h3 class="text-sm font-semibold mb-2">zigner APK</h3>
          <p class="text-dim text-sm mb-4 leading-relaxed">
            android app — install on your air-gapped device.
          </p>
          <a href={RELEASE} class="gold-link text-sm">
            latest release →
          </a>
        </div>

        <div class="card">
          <h3 class="text-sm font-semibold mb-2">zafu extension</h3>
          <p class="text-dim text-sm mb-4 leading-relaxed">
            browser extension for building and submitting transactions.
          </p>
          <a href={EXTENSION} class="gold-link text-sm">
            latest release →
          </a>
        </div>
      </div>

      <div class="card mt-4">
        <h3 class="text-sm font-semibold mb-2">verify your download</h3>
        <p class="text-dim text-sm mb-3 leading-relaxed">
          each release includes <code class="text-text">SHA256SUMS</code> signed
          with an SSH key. verify the APK after downloading:
        </p>
        <pre class="bg-bg border border-border rounded p-4 text-xs overflow-x-auto leading-relaxed">
{`# download the release files
curl -LO zigner-v*.apk
curl -LO SHA256SUMS
curl -LO SHA256SUMS.sig

# verify signature (requires allowed_signers file)
ssh-keygen -Y verify -f allowed_signers -I hq@rotko.net \\
  -n file -s SHA256SUMS.sig < SHA256SUMS

# verify checksum
sha256sum -c SHA256SUMS`}
        </pre>
      </div>
    </section>
  );
}
