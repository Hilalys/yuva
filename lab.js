const variations = [
  { id: "primary", folder: "upgraded", name: "Primary", idea: "The upgraded room planner with imports, exports, links, dark mode, and a full budget toolkit." },
  { id: "modern", name: "Modern", idea: "An architectural workspace with the same room list, budget, and progress." },
  { id: "basic", name: "Basic", idea: "A few household choices build a room-by-room checklist." },
  { id: "classic", folder: "classic", name: "Classic", idea: "The original cut-paper room planner." },
];

const root = document.querySelector("#yuva");
const url = new URL(location.href);
const params = url.searchParams;
const variant = variations.find(({ id }) => id === params.get("v")) ?? variations[0];
const folder = variant.folder ?? variant.id;
document.title = `Yuva · ${variant.name}`;

try {
  if (folder === "upgraded") {
    root.replaceChildren();
    root.style.height = "100dvh";
    root.style.overflow = "hidden";
    const frame = document.createElement("iframe");
    frame.title = "Yuva move-in planner";
    frame.src = "./Yuva_%20Move-in%20list%20helper.html";
    frame.style.cssText = "display:block;width:100%;height:100%;border:0;";
    root.append(frame);
  } else {
    const style = document.createElement("link");
    style.rel = "stylesheet";
    style.href = `./labs/${folder}/style.css`;
    const ready = new Promise((resolve, reject) => {
      style.addEventListener("load", resolve, { once: true });
      style.addEventListener("error", () => reject(new Error("Variation stylesheet couldn't load")), { once: true });
      document.head.append(style);
    });
    const [{ mount }] = await Promise.all([import(`./labs/${folder}/index.js`), ready]);
    root.replaceChildren();
    mount(root);
  }
} catch (error) {
  console.error(`Yuva: could not open the ${variant.id} variation`, error);
  const message = document.createElement("p");
  message.setAttribute("role", "alert");
  message.textContent = "This version of Yuva couldn't open. Reload the page or try another version.";
  root.replaceChildren(message);
}

window.labVariations = variations;
window.labReviewUrl = "./review/index.html";
await import("./lab-pill.js");
