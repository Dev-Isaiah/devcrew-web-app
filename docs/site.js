const byId = (id) => document.getElementById(id);

byId("theme-button").addEventListener("click", switchTheme);

// Copy buttons
for (const button of document.querySelectorAll(".copy button")) {
  button.addEventListener("click", async () => {
    const code = button.previousElementSibling;
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = "Copied";
    } catch {
      getSelection().selectAllChildren(code);
      button.textContent = "Selected";
    }
    setTimeout(() => { button.textContent = "Copy"; }, 2000);
  });
}

// The menu on phones. On a computer it is always there.
const menuButton = byId("menu-button");
function openMenu(isOpen) {
  document.documentElement.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", isOpen);
  byId("main").inert = isOpen;
}
menuButton.addEventListener("click", () => openMenu(menuButton.getAttribute("aria-expanded") !== "true"));
byId("menu").addEventListener("click", (event) => { if (event.target.closest("a")) openMenu(false); });
matchMedia("(min-width: 60rem)").addEventListener("change", () => openMenu(false));

// Search
const search = byId("search");
const find = byId("find");
const results = byId("results");
const MOST = 12;

function matches(words) {
  const score = (entry) => {
    const title = entry.title.toLowerCase().replaceAll("-", " ");
    const rest = `${entry.text} ${entry.also || ""}`.toLowerCase();
    let points = 0;
    for (const word of words) {
      if (title.split(" ").some((part) => part.startsWith(word))) points += 3;
      else if (title.includes(word)) points += 2;
      else if (rest.includes(word)) points += 1;
      else return 0;
    }
    return entry.where === "Skill" ? points + 0.5 : points; // on a tie, skills come first
  };
  return window.searchWords.map((entry) => ({ entry, points: score(entry) }))
    .filter(({ points }) => points > 0).sort((a, b) => b.points - a.points).map(({ entry }) => entry);
}

function showResults() {
  const words = find.value.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const hits = words.length ? matches(words) : [];
  results.replaceChildren(...hits.slice(0, MOST).map((entry) => {
    const link = document.createElement("a");
    link.href = entry.link;
    for (const [tag, text] of [["b", entry.title], ["i", entry.where], ["span", entry.text]]) {
      const part = document.createElement(tag);
      part.textContent = text;
      link.append(part, " ");
    }
    const item = document.createElement("li");
    item.append(link);
    return item;
  }));
  if (!words.length) byId("found").textContent = "";
  else if (!hits.length) byId("found").textContent = "Nothing matches. Try one simpler word, or just ask Claude in your own words.";
  else if (hits.length > MOST) byId("found").textContent = `The best ${MOST} of ${hits.length} matches`;
  else byId("found").textContent = hits.length === 1 ? "1 match" : `${hits.length} matches`;
}

function openSearch() {
  if (search.open) return;
  openMenu(false);
  search.showModal();
  find.select();
}

const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
if (isMac) document.querySelector("#search-button kbd").textContent = "⌘ K";
byId("search-button").addEventListener("click", openSearch);
byId("search-close").addEventListener("click", () => search.close());
find.addEventListener("input", showResults);
search.addEventListener("click", (event) => {
  if (event.target === search || event.target.closest("a")) search.close(); // outside the box, or a result
});
search.addEventListener("keydown", (event) => {
  const links = [...results.querySelectorAll("a")];
  const at = links.indexOf(document.activeElement);
  if (event.key === "Enter" && document.activeElement === find && links.length) links[0].click();
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (!step || !links.length) return;
  event.preventDefault();
  (links[at + step] || (step < 0 ? find : links[at])).focus();
});

document.addEventListener("keydown", (event) => {
  if (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey) {
    event.preventDefault();
    openSearch();
  }
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    openMenu(false);
    menuButton.focus();
  }
});

// "On this page" marks the section you're reading.
const places = [...document.querySelectorAll(".contents a")];
const headings = places.map((link) => byId(link.hash.slice(1)));
function markPlace() {
  const isAtEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
  const passed = headings.filter((heading) => heading.getBoundingClientRect().top < 140).length - 1;
  const current = isAtEnd && scrollY > 0 ? places.length - 1 : passed;
  places.forEach((link, i) => (i === current ? link.setAttribute("aria-current", "true") : link.removeAttribute("aria-current")));
}
if (places.length) {
  addEventListener("scroll", markPlace, { passive: true });
  markPlace();
}
