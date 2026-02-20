import { createSignal, Show, For } from "solid-js";
import { REPO } from "../data";

const links = [
  { href: "#features", label: "features" },
  { href: "#security", label: "security" },
  { href: "#install", label: "install" },
  { href: "#networks", label: "networks" },
  { href: "#learn", label: "learn" },
  { href: "#downloads", label: "download" },
];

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
          <span class="i-carbon-menu text-xl" />
        </button>

        <div class="hidden md:flex items-center gap-6 text-sm text-dim">
          <For each={links}>
            {(l) => <a href={l.href} class="hover:text-text transition-colors">{l.label}</a>}
          </For>
          <a href={REPO} target="_blank" rel="noopener" class="hover:text-text transition-colors">
            <span class="i-carbon-logo-github text-lg" />
          </a>
        </div>
      </div>

      <Show when={open()}>
        <div class="md:hidden border-t border-border bg-bg px-6 py-4 flex flex-col gap-3 text-sm text-dim">
          <For each={links}>
            {(l) => <a href={l.href} onClick={() => setOpen(false)} class="hover:text-text">{l.label}</a>}
          </For>
          <a href={REPO} target="_blank" rel="noopener" class="hover:text-text">
            github
          </a>
        </div>
      </Show>
    </nav>
  );
}
