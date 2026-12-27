// What an AI assistant can do with the tasks (Android AppFunctions, see
// TodoAppFunctionService.kt). The same code runs in the WebView while the app is
// open and, while it is closed, inside the bundled game logic (Rhino, see
// AssistantRunner.kt) - after changing it, run `npm run build:game-bundle`.
//
// Every function returns plain data, or { error, message } with a message that
// tells the assistant what to do instead.
import { COIN_REWARD } from "./game-constants.js";
import { hasActiveDeadline } from "./game-notifications.js";
import { rolloverCheckpoints } from "./game-progression.js";
import { checkRecurringTasks } from "./game-schedule.js";
import { state } from "./game-state.js";
import { addTask, chainPredecessor, chainSatisfiesDependency, completeTask, editTask, highlightRatingBreakdown, highlightTasks, moveTaskIntoGroup, sortHighlights, subtaskChainSatisfies, subtaskPredecessor, toggleSubtask } from "./game-tasks.js";

const TITLE_MAX = 80; // same as the input field for new tasks
const ASSISTANT_REPEATS = ["none", "daily", "weekly", "monthly"];

function fail(error, message) {
  return { error, message };
}

function describeTask(task) {
  const group = state.groups.find((g) => g.id === task.groupId);
  const blockedBy = chainSatisfiesDependency(task) ? null : chainPredecessor(task);
  return {
    id: task.id,
    title: task.title,
    group: group ? group.title : null,
    difficulty: task.difficulty ?? null,
    importance: task.importance ?? 0,
    fun: task.fun === true,
    repeat: task.repeat,
    deadline: hasActiveDeadline(task) ? task.deadline : null,
    blockedBy: blockedBy ? blockedBy.title : null,
    subtasks: task.subtasks.filter((st) => !st.done).map((st) => ({ id: st.id, title: st.title })),
  };
}

function listOpenTasks() {
  return { tasks: sortHighlights(state.tasks.filter((t) => !t.done)).map(describeTask) };
}

// The Highlight tab, without the tasks that wait for another one.
function suggestTasks() {
  const now = Date.now();
  const tasks = sortHighlights(highlightTasks(), now).filter(chainSatisfiesDependency);
  return {
    tasks: tasks.map((task) => {
      const reasons = highlightRatingBreakdown(task, now).steps
        .filter((step) => step.points > 0 && step.id !== "importance")
        .map((step) => step.label);
      if (task.pinned) reasons.unshift("Pinned by the user");
      return { task: describeTask(task), reasons };
    }),
  };
}

// Everything the completion earned, including subtasks, daily goals and bonuses.
function complete(item, action) {
  const { coins, gems, xp } = state;
  action();
  return { title: item.title, coins: state.coins - coins, gems: state.gems - gems, xp: state.xp - xp };
}

function completeSubtask(parent, subtask) {
  if (subtask.done || parent.done) return fail("already_done", `"${subtask.title}" is already completed.`);
  if (!chainSatisfiesDependency(parent)) {
    return fail("blocked", `"${parent.title}" can only be worked on after "${chainPredecessor(parent).title}" is completed.`);
  }
  if (!subtaskChainSatisfies(parent, subtask)) {
    return fail("blocked", `"${subtask.title}" can only be completed after "${subtaskPredecessor(parent, subtask).title}".`);
  }
  const completed = complete(subtask, () => toggleSubtask(parent, subtask));
  return { ...completed, parentCompleted: parent.done };
}

// `id` is the id of a task or of a subtask; both come from the same counter.
function completeById({ id }) {
  const task = state.tasks.find((t) => t.id === id);
  if (!task) {
    const parent = state.tasks.find((t) => t.subtasks.some((st) => st.id === id));
    if (parent) return completeSubtask(parent, parent.subtasks.find((st) => st.id === id));
    return fail("not_found", `There is no task with id ${id}. List the open tasks to get valid ids.`);
  }
  if (task.done) return fail("already_done", `"${task.title}" is already completed.`);
  if (!chainSatisfiesDependency(task)) {
    return fail("blocked", `"${task.title}" can only be completed after "${chainPredecessor(task).title}".`);
  }
  return { ...complete(task, () => completeTask(task)), parentCompleted: false };
}

// The schedule the form for new tasks would set for a repeating task.
function repeatSchedule(repeat, deadline) {
  if (deadline === null) return { deadlineEnabled: false };
  const at = new Date(deadline);
  const two = (n) => String(n).padStart(2, "0");
  const schedule = { deadlineEnabled: true, repeatTime: at.getHours() * 60 + at.getMinutes() };
  if (repeat === "weekly") {
    schedule.repeatWeekdays = [at.getDay()];
    schedule.deadlineRule = { kind: "fixed", slots: [{ weekday: at.getDay(), time: `${two(at.getHours())}:${two(at.getMinutes())}` }] };
  }
  return schedule;
}

function createTask(args) {
  const title = String(args.title ?? "").trim();
  const difficulty = args.difficulty ?? "easy";
  const repeat = args.repeat ?? "none";
  const importance = args.importance ?? 3;
  const deadline = args.deadline ?? null;
  const groupName = String(args.group ?? "").trim();
  const fun = args.fun === true;

  if (!title) return fail("invalid", "The title is empty.");
  if (title.length > TITLE_MAX) return fail("invalid", `The title is longer than ${TITLE_MAX} characters. Shorten it.`);
  if (!Object.prototype.hasOwnProperty.call(COIN_REWARD, difficulty)) return fail("invalid", `Unknown difficulty "${difficulty}". Use one of: ${Object.keys(COIN_REWARD).join(", ")}.`);
  if (!ASSISTANT_REPEATS.includes(repeat)) return fail("invalid", `Unknown repeat "${repeat}". Use one of: ${ASSISTANT_REPEATS.join(", ")}.`);
  if (!(importance >= 0 && importance <= 10)) return fail("invalid", "The importance must be between 0 and 10.");
  if (deadline !== null && deadline <= Date.now()) return fail("invalid", "The deadline is in the past.");
  if (fun && (deadline !== null || repeat !== "none")) return fail("invalid", "Fun tasks can not have a deadline or repeat.");
  const group = groupName ? state.groups.find((g) => g.title.trim().toLowerCase() === groupName.toLowerCase()) : null;
  if (groupName && !group) {
    const names = state.groups.map((g) => `"${g.title}"`).join(", ");
    return fail("invalid", `There is no group "${groupName}". ${names ? `Existing groups: ${names}.` : "The user has no groups."}`);
  }

  const id = addTask(title, difficulty, repeat, deadline, importance, fun, 0);
  if (repeat !== "none") editTask(id, repeatSchedule(repeat, deadline));
  if (group) moveTaskIntoGroup(id, group.id);
  return describeTask(state.tasks.find((t) => t.id === id));
}

const ASSISTANT_FUNCTIONS = { listOpenTasks, suggestTasks, completeTask: completeById, createTask };

function runAssistantFunction(name, args = {}) {
  // The app may have been closed for days: open the repeating tasks that are due again.
  rolloverCheckpoints();
  checkRecurringTasks();
  return ASSISTANT_FUNCTIONS[name](args);
}

export { runAssistantFunction };
