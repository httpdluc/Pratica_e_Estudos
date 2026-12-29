import { tasks, countPending } from "./model.js";

export function renderTaskHTML(task) {
  return `<div>${task.done ? '✓' : '○' } ${task.text}</div>`;
}

export function renderPendingCountHTML(count) {
  return `<div>${count} tarefa(s) pendente(s) </div>`;
}