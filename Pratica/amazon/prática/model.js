export const tasks = [
  { text: "Estudar MVC", done: true },
  { text: "Fazer o exercício", done: false },
  { text: "Revisar o código", done: false }
];

export function countPending() {
  return tasks.filter(t => !t.done).length;
}