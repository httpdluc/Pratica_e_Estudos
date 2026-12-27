import { tasks, countPending } from './model.js';
import { renderTaskHTML, renderPendingCountHTML } from './view.js';

 function renderTasks() {
  let listHTML = "";

  tasks.forEach((task) => {
    listHTML += renderTaskHTML(task);
  });

  const pending = countPending();
  const pendingHTML = renderPendingCountHTML(pending);

  document.getElementById('taskList').innerHTML = listHTML;
  document.getElementById('pendingCount').innerHTML = pendingHTML;
}

renderTasks();