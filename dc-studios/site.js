'use strict';
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#main-nav');
toggle.addEventListener('click', () => {
  const expanded = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('is-open', !expanded);
});
const tasks = [...document.querySelectorAll('[data-task]')];
if (tasks.length) {
  const count = document.querySelector('#tracker-count');
  const bar = document.querySelector('#tracker-progress');
  const progress = document.querySelector('[role="progressbar"]');
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem('dcScreenGuideChecklist') || '{}') || {}; } catch (error) { saved = {}; }
  tasks.forEach(task => { task.checked = Boolean(saved[task.dataset.task]); });
  function update() {
    const done = tasks.filter(task => task.checked).length;
    const percent = Math.round(done / tasks.length * 100);
    count.textContent = `${done} of ${tasks.length}`;
    bar.style.width = `${percent}%`;
    progress.setAttribute('aria-valuenow', String(percent));
    const data = Object.fromEntries(tasks.map(task => [task.dataset.task, task.checked]));
    try { localStorage.setItem('dcScreenGuideChecklist', JSON.stringify(data)); } catch (error) { /* The checklist still works for this visit. */ }
  }
  tasks.forEach(task => task.addEventListener('change', update));
  document.querySelector('#reset-tracker').addEventListener('click', () => { tasks.forEach(task => { task.checked = false; }); update(); });
  update();
}
const form = document.querySelector('#contact-form');
if (form) {
  form.addEventListener('submit', event => {
    event.preventDefault();
    const result = document.querySelector('#form-result');
    result.replaceChildren();
    const heading = document.createElement('strong');
    heading.textContent = `Thanks, ${form.elements.name.value.trim()}! Your message is shown below:`;
    const topic = document.createElement('p');
    topic.textContent = `Topic: ${form.elements.topic.value}`;
    const message = document.createElement('p');
    message.textContent = form.elements.message.value.trim();
    result.append(heading, topic, message);
    result.hidden = false;
  });
}
