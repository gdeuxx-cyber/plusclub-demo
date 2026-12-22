const steps = [...document.querySelectorAll(".step")];
const dots = [...document.querySelectorAll(".dot")];
const backBtn = document.getElementById("backBtn");
const nextBtn = document.getElementById("nextBtn");
let current = 0;

function showStep(index) {
  current = index;
  steps.forEach((step, i) => step.classList.toggle("hidden", i !== current));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
  backBtn.disabled = current === 0;
  nextBtn.textContent = current === steps.length - 1 ? "Recommencer ↻" : "Continuer →";
}

backBtn.addEventListener("click", () => showStep(Math.max(0, current - 1)));

nextBtn.addEventListener("click", () => {
  if (current === 1) {
    const nickname = document.getElementById("nickname").value.trim();
    document.getElementById("finalMessage").textContent =
      nickname ? `Bravo ${nickname} ! Tu as parcouru les trois étapes.` : "Tu as parcouru les trois étapes.";
  }
  showStep(current === steps.length - 1 ? 0 : current + 1);
});

document.getElementById("theme").addEventListener("change", (event) => {
  document.body.classList.remove("blue", "purple");
  if (event.target.value !== "yellow") document.body.classList.add(event.target.value);
});

showStep(0);
