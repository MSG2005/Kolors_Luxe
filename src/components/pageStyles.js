const sheets = new Map();
let request = 0;
/** Only the current page's utility stylesheet is active; shared theme remains last. */
export async function applyPageStyles(page) {
  const ticket = ++request;
  let entry = sheets.get(page);
  if (!entry) {
    let link = document.querySelector(`link[data-page-style="${page}"]`);
    const existing = Boolean(link);
    if (!link) {
      link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = `/styles/${page}.css`;
      link.media = "not all";
      link.dataset.pageStyle = page;
    }
    const ready = link.sheet
      ? Promise.resolve()
      : new Promise((resolve, reject) => {
          link.addEventListener("load", resolve, { once: true });
          link.addEventListener(
            "error",
            () => reject(new Error("Styles unavailable")),
            { once: true },
          );
        });
    entry = { link, ready };
    sheets.set(page, entry);
    if (!existing)
      document.head.insertBefore(
        link,
        document.querySelector("[data-shared-theme]"),
      );
  }
  await entry.ready;
  if (ticket !== request) return;
  document.querySelectorAll("link[data-page-style]").forEach((link) => {
    link.media = link.dataset.pageStyle === page ? "all" : "not all";
  });
  document.documentElement.dataset.page = page;
}
