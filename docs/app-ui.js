import * as Game from "./game.js";
import { AppUI } from "./app-state.js";
import { state } from "./game-state.js";
import { ensureNotificationPermission, hapticNotification, isNative } from "./native-bridge.js";
import { ICONS } from "./game-icons.js";

const balanceAnim = new Map();

function animateBalance(el, target) {
  if (!el) return;
  const from = Number(el.textContent) || 0;
  if (from === target) return;
  if (balanceAnim.has(el)) cancelAnimationFrame(balanceAnim.get(el));
  const start = performance.now();
  const duration = Math.min(900, 200 + Math.abs(target - from) * 30);
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(from + (target - from) * eased);
    if (t < 1) balanceAnim.set(el, requestAnimationFrame(tick));
    else balanceAnim.delete(el);
  }
  balanceAnim.set(el, requestAnimationFrame(tick));
}

function renderBalances() {
  animateBalance(AppUI.els.coinBalanceEl, Game.state.coins);
  animateBalance(AppUI.els.gemBalanceEl, Game.state.gems);
}

let toastTimer = null;

const TOAST_MS = 2800;
// With lines below the message there is more to read.
const DETAILS_TOAST_MS = 4500;

const toastQueue = [];

// After saving a task: tell the user when its notification will not arrive.
function warnAboutNotification(task) {
  if (!task || !Number.isFinite(task.notifyBeforeMs)) return;
  const problem = Game.notificationProblem(task);
  if (problem === "no-deadline") showToast(ICONS.bell + " No notification: this task has no deadline");
  else if (problem === "past") showToast(ICONS.bell + " The notification time for this deadline has already passed");
  if (!isNative()) return;
  ensureNotificationPermission().then((granted) => {
    if (!granted) showToast(ICONS.bell + " Notifications are disabled " + ICONS.emDash + " enable them in the settings");
  });
}

function toastDetails(details) {
  const list = document.createElement("div");
  list.className = "toast-details";
  for (const { label, value } of details) {
    const labelEl = document.createElement("span");
    labelEl.textContent = label;
    const valueEl = document.createElement("span");
    valueEl.className = "toast-value";
    valueEl.textContent = value;
    list.append(labelEl, valueEl);
  }
  return list;
}

// A toast with details is tall: keep it above the rating question, so that its
// buttons stay free.
function placeToast() {
  const { toastEl } = AppUI.els;
  toastEl.style.bottom = "";
  if (!toastEl.classList.contains("detailed")) return;
  const tops = [...document.querySelectorAll(".rating-panel")].map((panel) => panel.offsetTop); // offsetTop: not changed by the pop-in animation
  if (tops.length) toastEl.style.bottom = `${window.innerHeight - Math.min(...tops) + 22}px`;
}

function displayNextToast() {
  const next = toastQueue.shift();
  if (next === undefined) {
    AppUI.els.toastEl.classList.add("hidden");
    toastTimer = null;
    return;
  }
  const { message, details } = next;
  const detailed = details.length > 0;
  AppUI.els.toastEl.textContent = message;
  AppUI.els.toastEl.classList.toggle("detailed", detailed);
  if (detailed) AppUI.els.toastEl.appendChild(toastDetails(details));
  AppUI.els.toastEl.classList.remove("hidden");
  placeToast();
  toastTimer = setTimeout(displayNextToast, detailed ? DETAILS_TOAST_MS : TOAST_MS);
}

function showToast(message, details = []) {
  toastQueue.push({ message, details });
  if (toastTimer === null) displayNextToast();
}

const UNDO_MS = 7000;
let undoBar = null;

// Bar with an Undo button after something was deleted. One at a time.
function showUndo(message, undo) {
  if (!undo) return;
  closeUndo();
  const el = document.createElement("div");
  el.className = "undo-bar";
  el.setAttribute("role", "status");
  const text = document.createElement("span");
  text.textContent = message;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "Undo";
  el.append(text, btn);
  const bar = {
    close() {
      clearTimeout(timer);
      el.remove();
      if (undoBar === bar) undoBar = null;
    },
  };
  const timer = setTimeout(bar.close, UNDO_MS);
  btn.addEventListener("click", () => {
    bar.close();
    undo();
  });
  undoBar = bar;
  document.body.appendChild(el);
}

// The data was replaced (import, reset): there is nothing left to undo.
function closeUndo() {
  if (undoBar) undoBar.close();
}

const VIBRATE_BASE_MS = 40;
const VIBRATE_MAX_MS = 250;

function vibrateForReward(reward) {
  if (typeof navigator === "undefined" || typeof navigator.vibrate !== "function" || !reward) return;
  const score = (reward.coins || 0) + (reward.gems || 0) * 20 + (reward.xp || 0) * 2;
  navigator.vibrate(Math.min(VIBRATE_MAX_MS, VIBRATE_BASE_MS + Math.round(score)));
}

// Short one-shot vibration (e.g. fun toggle). Prefers the WebView's
// navigator.vibrate (works in the Android app); falls back to the Capacitor
// haptics plugin where the web vibration API is missing.
function vibrateShort(ms = 60) {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    navigator.vibrate(ms);
    return;
  }
  hapticNotification("Success");
}

// Little party burst at a fun toggle button when it is switched on (shared by
// the create form and the edit form).
function funToggleCelebration(btn) {
  if (window.Confetti && btn) {
    Confetti.burstAt(Confetti.originOf(btn), 14, {
      colors: ["#FF5F6D", "#FFC371", "#F9F871", "#7BED9F", "#70A1FF", "#E056FD"],
      sizePx: 4, vyMin: -280, vyMax: -120, vx: 120, spin: 420, gravity: 700, lifetimeMs: 800,
    });
  }
  vibrateShort(60);
}

export { animateBalance, balanceAnim, closeUndo, displayNextToast, funToggleCelebration, placeToast, renderBalances, showToast, showUndo, toastQueue, toastTimer, vibrateForReward, vibrateShort, warnAboutNotification };
