import '../style.css';
import { layout } from './components/layout.js';
import { projects } from './data/projects.js';
import { Home } from './pages/Home.js';
import { About } from './pages/About.js';
import { Projects, projectSections } from './pages/Projects.js';
import { ProjectDetail } from './pages/ProjectDetail.js';
import { Skills } from './pages/Skills.js';
import { Experience } from './pages/Experience.js';
import { Contact } from './pages/Contact.js';

function render() {
  const path = decodeURIComponent(location.hash.slice(1) || '/').replace(/\/$/, '') || '/';
  const projectId = path.startsWith('/projects/') ? path.split('/')[2] : null;
  const project = projects.find((item) => item.id === projectId);

  const routes = {
    '/': Home,
    '/about': About,
    '/projects': Projects,
    '/skills': Skills,
    '/experience': Experience,
    '/contact': Contact
  };

  const page = project ? ProjectDetail(project) : (routes[path] || Home)();
  document.getElementById('app').innerHTML = layout(page, path);

  const menuButton = document.getElementById('menu');
  menuButton.addEventListener('click', () => {
    const nav = document.getElementById('site-nav');
    const expanded = nav.classList.toggle('show');
    menuButton.setAttribute('aria-expanded', String(expanded));
    menuButton.setAttribute('aria-label', expanded ? '메뉴 닫기' : '메뉴 열기');
  });

  document.getElementById('site-nav').addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      document.getElementById('site-nav').classList.remove('show');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', '메뉴 열기');
    }
  });

  document.querySelectorAll('.filter').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.filter').forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
      document.querySelectorAll('.filter').forEach((item) => {
        item.setAttribute('aria-pressed', String(item === button));
      });

      const filter = button.dataset.filter;
      const filtered = filter === 'all' ? projects : projects.filter(item => {
        const categories = item.filters || (item.id === 'dur' ? ['app'] : ['cloud', 'automation']);
        return categories.includes(filter);
      });
      document.getElementById('project-grid').innerHTML = projectSections(filtered);
    });
  });

  document.title = `${project ? project.title : path === '/' ? 'Home' : path.slice(1)} | Giyeol Portfolio`;
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();

window.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  const menuButton = document.getElementById('menu');
  const nav = document.getElementById('site-nav');
  if (!menuButton || !nav?.classList.contains('show')) return;
  nav.classList.remove('show');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', '메뉴 열기');
  menuButton.focus();
});
