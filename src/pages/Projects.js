import { asset, heading, routeHref } from '../components/layout.js';
import { projects } from '../data/projects.js';

export function projectCard(project) {
  const personal = project.category === 'mini';

  return `
    <a class="project-card card ${personal ? 'project-card-personal' : ''}" href="${routeHref(`/projects/${project.id}`)}">
      <div class="project-thumb">
        <img src="${asset(project.image)}" alt="${project.title} 아키텍처" loading="lazy">
        <span class="project-card-sticker">${personal ? '개인 작업' : project.tags[0]}</span>
      </div>
      <div class="project-body">
        <div class="inline-tags">${project.tags.slice(0, 3).map((tag) => `<span>${tag}</span>`).join('')}</div>
        <h3>${project.title}</h3>
        <p>${project.subtitle}</p>
        <div class="card-bottom">
          <span><strong>${project.period}</strong><small>${project.team}</small></span>
          <b>자세히 보기 <span aria-hidden="true">↗</span></b>
        </div>
      </div>
    </a>
  `;
}

export function projectSections(items) {
  const groups = [
    ['메인 프로젝트', items.filter(item => item.category !== 'mini')],
    ['개인 프로젝트', items.filter(item => item.category === 'mini')]
  ];
  return groups.filter(([, list]) => list.length).map(([title, list]) => `
    <section class="project-group ${title === '개인 프로젝트' ? 'project-group-personal' : ''}">
      <h2>${title} <span>${list.length}개</span></h2>
      <div class="projects-grid">${list.map(projectCard).join('')}</div>
    </section>
  `).join('') || '<p>해당하는 프로젝트가 없습니다.</p>';
}

export function Projects() {
  return `
    <div class="projects-page">
      ${heading('Projects', '프로젝트', '프로젝트를 선택하면 아키텍처와 트러블슈팅 전체 내용을 볼 수 있습니다.')}
      <div class="projects-tools">
        <span>관심 있는 분야를 골라보세요</span>
        <div class="filterbar" role="group" aria-label="프로젝트 분류 필터">
          <button class="filter active" type="button" data-filter="all" aria-pressed="true">전체</button>
          <button class="filter" type="button" data-filter="cloud" aria-pressed="false">클라우드 / 인프라</button>
          <button class="filter" type="button" data-filter="automation" aria-pressed="false">자동화 / CI·CD</button>
          <button class="filter" type="button" data-filter="app" aria-pressed="false">애플리케이션</button>
        </div>
      </div>
      <div id="project-grid">
        ${projectSections(projects)}
      </div>
    </div>
  `;
}
