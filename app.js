import { initInvestigationLab } from "./labs.js";
import { tiers } from "./questions.js";
import { buildSession, TOTAL } from "./session.js";
import { ScoreTracker } from "./score.js";

const $ = (id) => document.getElementById(id);
const COLORS = ["#70b9ae", "#78a8c9", "#b4a367", "#dc8c61", "#e4686d"];
const LABELS = ["DÉBUTANT", "INITIATION", "INTERMÉDIAIRE", "AVANCÉ", "EXPERT"];
const STORAGE_KEY = "clutch-ctflab-attempt-v1";
let attempt = 0;
try {
  attempt = Number.parseInt(localStorage.getItem(STORAGE_KEY) ?? "0", 10);
  attempt = Number.isSafeInteger(attempt) && attempt >= 0 ? attempt % 2 : 0;
} catch { /* The lab still works when storage is disabled. */ }
let session = buildSession(attempt);
let position = 0;
let solved = false;
const score = new ScoreTracker(TOTAL);

function saveNextAttempt() {
  try { localStorage.setItem(STORAGE_KEY, String(1 - attempt)); } catch { /* Optional. */ }
}

saveNextAttempt();

function renderLegend(active) {
  const legend = $("tier-legend");
  legend.replaceChildren();
  tiers.forEach((tier, index) => {
    const chip = document.createElement("span");
    chip.className = `tier-chip${index === active ? " active" : ""}`;
    chip.style.setProperty("--chip-color", COLORS[index]);
    const dot = document.createElement("span");
    dot.className = "tier-dot";
    dot.setAttribute("aria-hidden", "true");
    chip.append(dot, `${tier.name} · ${tier.count}`);
    legend.append(chip);
  });
}

function updateProgress(completed) {
  $("progress").setAttribute("aria-valuenow", String(completed));
  $("progress").setAttribute("aria-valuetext", `${completed} défis terminés sur ${TOTAL}`);
  $("progress-fill").style.width = `${completed / TOTAL * 100}%`;
}

function render() {
  const item = session[position];
  solved = false;
  $("question-wrap").hidden = false;
  $("summary").hidden = true;
  document.body.dataset.tier = String(item.tierIndex);
  renderLegend(item.tierIndex);
  $("stage-label").textContent = `PALIER ${String(item.tierIndex + 1).padStart(2, "0")} / 05`;
  $("stage-heading").textContent = tiers[item.tierIndex].name;
  $("question-number").textContent = String(position + 1).padStart(2, "0");
  $("level-label").textContent = `DÉFI ${String(position + 1).padStart(2, "0")}`;
  $("difficulty-label").textContent = LABELS[item.tierIndex];
  $("question").textContent = item.prompt;
  updateProgress(position);
  const options = $("options");
  options.replaceChildren();
  item.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = String(index);
    input.required = true;
    const text = document.createElement("span");
    text.textContent = option.text;
    label.append(input, text);
    options.append(label);
  });
  $("check").hidden = false;
  $("next").hidden = true;
  $("next").innerHTML = position === TOTAL - 1 ? "Voir mon score <span aria-hidden='true'>→</span>" : "Défi suivant <span aria-hidden='true'>→</span>";
  $("feedback").hidden = true;
  $("feedback").className = "feedback";
  $("question-wrap").style.animation = "none";
  void $("question-wrap").offsetWidth;
  $("question-wrap").style.animation = "";
}

$("answer-form").addEventListener("submit", (event) => {
  event.preventDefault();
  if (solved) return;
  const checked = document.querySelector('input[name="answer"]:checked');
  if (!checked) return;
  const choice = Number(checked.value);
  const item = session[position];
  const feedback = $("feedback");
  const isCorrect = item.options[choice].correct;
  feedback.replaceChildren();
  feedback.classList.toggle("error", !isCorrect);
  const heading = document.createElement("strong");
  if (isCorrect) {
    score.answer(true);
    solved = true;
    heading.textContent = "Bonne réponse";
    feedback.append(heading, item.explanation);
    document.querySelectorAll('input[name="answer"]').forEach((input) => { input.disabled = true; });
    $("options").children[choice].classList.add("correct");
    $("check").hidden = true;
    $("next").hidden = false;
    updateProgress(position + 1);
    $("next").focus();
  } else {
    score.answer(false);
    heading.textContent = "Pas encore";
    feedback.append(heading, "Observe les indices et essaie une autre réponse.");
    $("options").children[choice].classList.add("wrong");
  }
  feedback.hidden = false;
  if (!isCorrect) checked.focus();
});

$("next").addEventListener("click", () => {
  if (!solved) return;
  if (position === TOTAL - 1) {
    $("question-wrap").hidden = true;
    $("summary").hidden = false;
    $("stage-label").textContent = "PARCOURS TERMINÉ";
    $("stage-heading").textContent = "Résultat";
    $("final-score").textContent = String(score.correctFirstTry);
    $("summary-heading").focus({ preventScroll: true });
  } else {
    position += 1;
    render();
    $("question").focus({ preventScroll: true });
  }
});

$("restart").addEventListener("click", () => {
  attempt = 1 - attempt;
  session = buildSession(attempt);
  saveNextAttempt();
  position = 0;
  score.reset();
  render();
  $("question").focus({ preventScroll: true });
});

render();

initInvestigationLab();
