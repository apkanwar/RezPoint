// Simple helper to trigger the global contact modal from anywhere in the app.
export function openContactModal() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("open-contact-modal"));
}

