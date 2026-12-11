const search = document.querySelector('#search');
const filters = [...document.querySelectorAll('[data-filter]')];
const projects = [...document.querySelectorAll('.project')];
const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
let category = 'Todos';
function update() {
  const query = normalize(search.value);
  let count = 0;
  projects.forEach(project => {
    const visible = (category === 'Todos' || project.dataset.category === category) && normalize(project.querySelector('.project-info').textContent).includes(query);
    project.hidden = !visible;
    if (visible) count++;
  });
  filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.filter === category)));
  document.querySelector('#results').textContent = `${count} ${count === 1 ? 'projeto para explorar' : 'projetos para explorar'}`;
  document.querySelector('.empty').hidden = count !== 0;
}
search.addEventListener('input', update);
filters.forEach(button => button.addEventListener('click', () => { category = button.dataset.filter; update(); }));
document.querySelector('#clear').addEventListener('click', () => { search.value = ''; category = 'Todos'; update(); search.focus(); });

const selected = document.querySelector('.selected-projects');
if (selected && projects.length >= 2) {
  const first = Math.floor(Math.random() * projects.length);
  const second = (first + 1 + Math.floor(Math.random() * (projects.length - 1))) % projects.length;

  const highlights = [first, second].map(index => {
    const project = projects[index];
    const highlight = document.createElement('article');
    highlight.className = 'selected-project selected-project-random';

    const image = project.querySelector('img').cloneNode();
    const copy = project.querySelector('.project-info').cloneNode(true);
    copy.className = 'selected-copy';

    highlight.append(image, copy);
    return highlight;
  });

  selected.replaceChildren(...highlights);
}
