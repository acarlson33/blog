"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { NowPlaying } from "now-playing-widget/react";

// World's genuinely most terrible marquee... proceed at your own risk
function setupMarquee(el: Element) {
  const root = (el as HTMLElement & { shadowRoot: ShadowRoot | null })
    .shadowRoot;
  if (!root || root.querySelector("[data-np-marquee]")) return;
  const style = document.createElement("style");
  style.setAttribute("data-np-marquee", "");
  style.textContent = `
    @keyframes np-marquee {
      0%, 20% { transform: translateX(0); }
      80%, 100% { transform: translateX(var(--np-marquee-x)); }
    }
    .np-overflow {
      overflow: visible !important;
      text-overflow: clip !important;
      display: inline-block !important;
      animation: np-marquee var(--np-marquee-dur, 10s) ease-in-out infinite alternate;
      will-change: transform;
    }
  `;
  root.appendChild(style);

  // Apply and pray
  const apply = () => {
    const nodes: HTMLElement[] = [];
    const title = root.querySelector<HTMLElement>('[part="title"]');
    if (title) nodes.push(title);
    const meta = root.querySelector<HTMLElement>(".meta");
    if (meta) {
      nodes.push(meta);
    } else {
      const artist = root.querySelector<HTMLElement>('[part="artist"]');
      const album = root.querySelector<HTMLElement>('[part="album"]');
      if (artist) nodes.push(artist);
      if (album) nodes.push(album);
    }
    for (const node of nodes) {
      node.classList.remove("np-overflow");
      node.style.removeProperty("--np-marquee-x");
      node.style.removeProperty("--np-marquee-dur");
      const parent = node.parentElement as HTMLElement | null;
      if (parent?.dataset.npClip) {
        parent.style.removeProperty("overflow");
        delete parent.dataset.npClip;
      }
      const overflow = node.scrollWidth - node.clientWidth;
      if (overflow > 4) {
        const parent = node.parentElement as HTMLElement | null;
        if (parent) {
          parent.style.overflow = "hidden";
          parent.dataset.npClip = "1";
        }
        node.style.setProperty("--np-marquee-x", `-${overflow}px`);
        node.style.setProperty(
          "--np-marquee-dur",
          `${Math.max(4, overflow / 30)}s`,
        );
        node.classList.add("np-overflow");
      }
    }
  };

  apply();
  const obs = new MutationObserver(apply);
  obs.observe(root, { childList: true, subtree: true, characterData: true });
  return () => obs.disconnect();
}

// uhm... do your thing marquee!!
function useMarquee() {
  useEffect(() => {
    const cleanups = new Map<Element, () => void>();
    const attach = () => {
      document.querySelectorAll("now-playing").forEach((el) => {
        if (cleanups.has(el)) return;
        const cleanup = setupMarquee(el);
        if (cleanup) cleanups.set(el, cleanup);
      });
    };
    attach();
    const obs = new MutationObserver(attach);
    obs.observe(document.body, { childList: true, subtree: true });
    return () => {
      obs.disconnect();
      cleanups.forEach((fn) => fn());
    };
  }, []);
}

export function SiteNowPlaying() {
  const pathname = usePathname();
  useMarquee();
  if (pathname === "/about") return null;
  return <NowPlaying username="acarlson33" variant="card" interval={10000} />;
}
