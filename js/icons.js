function refreshIcons(element = document) {
  lucide.createIcons({
    root: element,
  });
}

document.addEventListener("DOMContentLoaded", () => {
  refreshIcons();
});
