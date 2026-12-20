(() => {
  const button = document.querySelector("#share");
  const dialog = document.querySelector("#share-dialog");
  const address = document.querySelector("#share-url");
  const copy = document.querySelector("#copy-url");
  const status = document.querySelector("#copy-status");
  if (!button || !dialog || typeof dialog.showModal !== "function") return;
  const onWeb = /^(http|https):$/.test(location.protocol);
  const onPublicHost = onWeb && !["localhost", "127.0.0.1", "[::1]"].includes(location.hostname);
  const link = (document.querySelector('link[rel="canonical"]')?.href || location.href).split("#")[0];
  button.hidden = false;
  button.addEventListener("click", async () => {
    if (onPublicHost && navigator.share) {
      try { await navigator.share({title: button.dataset.title, url: link}); return; }
      catch (error) { if (error.name === "AbortError") return; }
    }
    dialog.querySelector(".public").hidden = !onPublicHost;
    dialog.querySelector(".local").hidden = onPublicHost;
    address.hidden = copy.hidden = !onPublicHost;
    address.value = onPublicHost ? link : "";
    status.textContent = "";
    dialog.showModal();
  });
  copy.addEventListener("click", async () => {
    address.focus();
    address.select();
    try { await navigator.clipboard.writeText(address.value); status.textContent = "已复制链接。"; }
    catch { status.textContent = "链接已选中，可以手动复制。"; }
  });
})();
