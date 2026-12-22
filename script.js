/* ===== EDIT ONLY THIS PART ===== */
const PROFILE = {
  name: "mehdhad",
  bio: "Find me on these platforms.",
  photo: ""   // e.g. "photo.jpg"; leave empty to show your initial
};
const LINKS = [
  { title: "Instagram", icon: "fa-brands fa-instagram", url: "https://www.instagram.com/mehdhad_" },
  { title: "GitHub",    icon: "fa-brands fa-github",    url: "https://github.com/mehdhadterra-lab" },
  { title: "WhatsApp",  icon: "fa-brands fa-whatsapp",  url: "https://wa.me/qr/BCR2MPLRSWAQJ1?s=p" },
  { title: "Telegram",  icon: "fa-brands fa-telegram",  url: "https://t.me/Mehdhadd" }
];
/* =============================== */

const $ = id => document.getElementById(id);
$("name").textContent = PROFILE.name;
$("bio").textContent = PROFILE.bio;
if (PROFILE.photo) $("avatar").style.backgroundImage = `url("${PROFILE.photo}")`;
else $("avatar").textContent = PROFILE.name.replace("@", "").charAt(0).toUpperCase();

let timer;
function toast(msg) {
  $("toast").textContent = msg;
  $("toast").classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => $("toast").classList.remove("show"), 2500);
}
async function share(title, url) {
  if (navigator.share) {
    try { return await navigator.share({ title, url }); }
    catch (e) { if (e.name === "AbortError") return; }
  }
  try {
    await navigator.clipboard.writeText(url);
    return toast("Link copied");
  } catch (e) {}
  const box = document.createElement("textarea");
  box.value = url;
  document.body.appendChild(box);
  box.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (e) {}
  box.remove();
  if (ok) return toast("Link copied");
  toast("Select and copy: " + url);
  clearTimeout(timer); // stays on screen so it can be selected
  $("toast").style.pointerEvents = "auto";
  $("toast").style.userSelect = "all";
}
$("share").onclick = () => share(PROFILE.name, location.href);

LINKS.forEach(link => {
  const li = document.createElement("li");
  li.innerHTML = `<span class="icon"><i class="${link.icon}"></i></span><a></a><button aria-label="Share ${link.title} link">⋮</button>`;
  const a = li.querySelector("a");
  a.textContent = link.title;
  if (link.url) { a.href = link.url; a.target = "_blank"; a.rel = "noopener noreferrer"; }
  else { a.href = "#"; a.onclick = e => { e.preventDefault(); toast(link.title + " link coming soon"); }; }
  li.querySelector("button").onclick = () =>
    link.url ? share(link.title, link.url) : toast(link.title + " link coming soon");
  $("links").appendChild(li);
});
