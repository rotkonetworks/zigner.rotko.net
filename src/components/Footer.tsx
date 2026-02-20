export default function Footer() {
  return (
    <footer class="border-t border-border py-8 section-container">
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-dim text-xs">
        <span>
          <a href="https://rotko.net" target="_blank" rel="noopener" class="hover:text-text transition-colors">
            rotko networks
          </a>
        </span>
        <div class="flex items-center gap-4">
          <a
            href="https://github.com/rotkonetworks/zigner"
            target="_blank"
            rel="noopener"
            class="hover:text-text transition-colors"
          >
            github
          </a>
          <span>zigner: GPL-3.0 · zafu: MIT</span>
        </div>
      </div>
    </footer>
  );
}
