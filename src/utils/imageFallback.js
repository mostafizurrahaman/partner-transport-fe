// App-wide image fallback.
// Any <img> that has no src, an empty src or a URL that fails to load is swapped
// for a placeholder, so no page ever shows a broken-image icon.
// Small or round images (profile photos) get the avatar placeholder,
// everything else (items, evidence, vehicles) gets the generic image placeholder.

export const PLACEHOLDER_IMAGE = "/placeholder-image.svg";
export const PLACEHOLDER_AVATAR = "/placeholder-avatar.svg";

const isPlaceholder = (src = "") =>
  src.endsWith(PLACEHOLDER_IMAGE) || src.endsWith(PLACEHOLDER_AVATAR);

const looksLikeAvatar = (img) => {
  const cls = typeof img.className === "string" ? img.className : "";
  if (/rounded-full|avatar/i.test(cls) || img.closest(".ant-avatar")) return true;
  const r = img.getBoundingClientRect();
  const size = Math.max(r.width || img.width || 0, r.height || img.height || 0);
  return size > 0 && size <= 72;
};

const applyFallback = (img) => {
  if (!(img instanceof HTMLImageElement)) return;
  if (img.dataset.noFallback !== undefined) return;
  if (isPlaceholder(img.currentSrc || img.src)) return;
  img.src = looksLikeAvatar(img) ? PLACEHOLDER_AVATAR : PLACEHOLDER_IMAGE;
  img.classList.add("img-placeholder");
};

const needsFallback = (img) => {
  const raw = img.getAttribute("src");
  if (raw === null || raw.trim() === "" || raw === "null" || raw === "undefined") return true;
  return img.complete && img.naturalWidth === 0;
};

export const installImageFallback = () => {
  if (typeof window === "undefined" || window.__imageFallbackInstalled) return;
  window.__imageFallbackInstalled = true;

  // Image load errors don't bubble, so listen in the capture phase.
  window.addEventListener(
    "error",
    (e) => {
      if (e.target instanceof HTMLImageElement) applyFallback(e.target);
    },
    true,
  );

  // Images rendered with no src / src="" never fire a load or error event in some
  // cases, so also check every image React adds or changes.
  const scan = (root) => {
    if (root instanceof HTMLImageElement) {
      if (needsFallback(root)) applyFallback(root);
      return;
    }
    root.querySelectorAll?.("img").forEach((img) => {
      if (needsFallback(img)) applyFallback(img);
    });
  };

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "attributes") scan(m.target);
      else m.addedNodes.forEach((n) => n.nodeType === 1 && scan(n));
    }
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src"],
  });
  scan(document);
};
