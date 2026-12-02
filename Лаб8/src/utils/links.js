export function homeLink(page, hash = "") {
  if (page === "home") {
    return hash || "#top";
  }
  return `index.html${hash}`;
}
