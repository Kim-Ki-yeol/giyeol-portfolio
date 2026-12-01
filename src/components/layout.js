import { profile } from '../data/profile.js';

export const asset = (filename) => `${import.meta.env.BASE_URL}assets/${filename}`;
export const routeHref = (path) => `${import.meta.env.BASE_URL}#${path}`;

export const navItems = [
  ['/', '홈'],
  ['/about', '소개'],
  ['/projects', '프로젝트'],
  ['/skills', '기술 스택'],
  ['/experience', '경험'],
  ['/contact', '연락처']
];

export function link(path, label, className = '') {
  return `<a class="${className}" href="${routeHref(path)}">${label}</a>`;
}

export function heading(_eyebrow, title, description = '') {
  return `
    <div class="page-heading">
      <h1>${title}</h1>
      ${description ? `<p>${description}</p>` : ''}
    </div>
  `;
}

export function layout(content, activePath) {
  return `
    <div class="site">
      <header class="header">
        <div class="wrap nav">
          <a class="logo" href="${routeHref('/')}" aria-label="Giyeol 포트폴리오 홈">Giyeol<span class="dot">.</span></a>
          <nav class="navlinks" id="site-nav" aria-label="주 메뉴">
            ${navItems.map(([path, label]) => `<a class="${activePath === path || (path === '/projects' && activePath.startsWith('/projects/')) ? 'active' : ''}" href="${routeHref(path)}"${activePath === path || (path === '/projects' && activePath.startsWith('/projects/')) ? ' aria-current="page"' : ''}>${label}</a>`).join('')}
          </nav>
          <div class="nav-actions">
            <a class="github-icon" href="${profile.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
            <button id="menu" class="menu" type="button" aria-label="메뉴 열기" aria-controls="site-nav" aria-expanded="false"><span></span><span></span></button>
          </div>
        </div>
      </header>
      <main class="wrap main${activePath === '/' ? ' main-home' : ''}">${content}</main>
      <footer class="footer wrap">
        <a class="footer-logo" href="${routeHref('/')}" aria-label="Giyeol 포트폴리오 홈">Giyeol<span>.</span></a>
        <span class="footer-copy">© ${new Date().getFullYear()} Giyeol</span>
        <a class="footer-top" href="${routeHref('/')}" aria-label="페이지 맨 위로">처음으로</a>
      </footer>
    </div>
  `;
}
