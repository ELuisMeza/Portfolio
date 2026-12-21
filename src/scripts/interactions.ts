function initCopyButtons() {
  document.querySelectorAll<HTMLButtonElement>("[data-copy]").forEach((button) => {
    const label = button.querySelector<HTMLElement>("[data-copy-label]");
    const copyIcon = button.querySelector<HTMLElement>('[data-copy-icon="copy"]');
    const checkIcon = button.querySelector<HTMLElement>('[data-copy-icon="check"]');
    const defaultLabel = label?.textContent ?? "";
    let resetTimeout: number | undefined;

    button.addEventListener("click", async () => {
      await navigator.clipboard.writeText(button.dataset.copy ?? "");
      if (label) label.textContent = button.dataset.copiedLabel ?? defaultLabel;
      copyIcon?.classList.add("hidden");
      checkIcon?.classList.remove("hidden");

      window.clearTimeout(resetTimeout);
      resetTimeout = window.setTimeout(() => {
        if (label) label.textContent = defaultLabel;
        copyIcon?.classList.remove("hidden");
        checkIcon?.classList.add("hidden");
      }, 2000);
    });
  });
}

function initSpotlight() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  document.querySelectorAll<HTMLElement>("[data-spotlight]").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--x", `${event.clientX - rect.left}px`);
      card.style.setProperty("--y", `${event.clientY - rect.top}px`);
    });
  });
}

export function initInteractions() {
  initCopyButtons();
  initSpotlight();
}
