import { createSignal } from "solid-js";

export default function Nav() {
  const [open, setOpen] = createSignal(false);

  return (
    <nav class="fixed top-0 w-full bg-bg/90 backdrop-blur border-b border-border z-50">
      <div class="section-container flex items-center justify-between h-14">
        <a href="#" class="text-gold font-semibold tracking-wide text-sm">
          zafu zigner
        </a>

        <button
          class="md:hidden text-dim hover:text-text"
          onClick={() => setOpen(!open())}
          aria-label="menu"
        >
          <div class="i-carbon-menu text-xl" />
        </button>

        <div class="hidden md:flex items-center gap-6 text-sm text-dim">
          <a href="#features" class="hover:text-text transition-colors">features</a>
          <a href="#how-it-works" class="hover:text-text transition-colors">how it works</a>
          <a href="#networks" class="hover:text-text transition-colors">networks</a>
          <a href="#downloads" class="hover:text-text transition-colors">download</a>
          <a
            href="https://github.com/rotkonetworks/zigner"
            target="_blank"
            rel="noopener"
            class="hover:text-text transition-colors"
          >
            <div class="i-carbon-logo-github text-lg" />
          </a>
        </div>
      </div>

      {open() && (
        <div class="md:hidden border-t border-border bg-bg px-6 py-4 flex flex-col gap-3 text-sm text-dim">
          <a href="#features" onClick={() => setOpen(false)} class="hover:text-text">features</a>
          <a href="#how-it-works" onClick={() => setOpen(false)} class="hover:text-text">how it works</a>
          <a href="#networks" onClick={() => setOpen(false)} class="hover:text-text">networks</a>
          <a href="#downloads" onClick={() => setOpen(false)} class="hover:text-text">download</a>
          <a href="https://github.com/rotkonetworks/zigner" target="_blank" rel="noopener" class="hover:text-text">
            github
          </a>
        </div>
      )}
    </nav>
  );
}
