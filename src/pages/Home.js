import { asset, link, routeHref } from '../components/layout.js';
import { profile } from '../data/profile.js';
import { projects } from '../data/projects.js';

const featuredProjectIds = ['ai-sre', 'warm-standby', 'issueflow-ai'];

function featuredProjectCard(project) {
  const personal = project.category === 'mini';

  return `
    <a class="home-project-card ${personal ? 'home-project-card-personal' : ''}" href="${routeHref(`/projects/${project.id}`)}">
      <div class="home-project-art">
        <img src="${asset(project.image)}" alt="${project.title} 프로젝트 아키텍처" loading="lazy">
        <span class="home-project-sticker">${personal ? '개인 프로젝트' : project.tags[0]}</span>
      </div>
      <div class="home-project-copy">
        <span class="home-project-period">${project.period}</span>
        <h3>${project.title}</h3>
        <p>${project.subtitle}</p>
        <span class="home-project-more">프로젝트 보기 <span aria-hidden="true">↗</span></span>
      </div>
    </a>
  `;
}

export function Home() {
  const featuredProjects = featuredProjectIds
    .map((id) => projects.find((project) => project.id === id))
    .filter(Boolean);

  return `
    <div class="home-page">
      <section class="home-hero" aria-labelledby="home-title">
        <div class="home-portrait-card">
          <div class="home-portrait-frame">
            <img src="${asset(profile.photo)}" alt="김기열 증명사진" onerror="this.hidden=true;this.nextElementSibling.hidden=false">
            <p class="photo-fallback" hidden>assets/profile-photo.jpg 파일을 넣어주세요.</p>
          </div>
          <div class="home-portrait-caption">
            <strong>${profile.name}</strong>
            <span>${profile.title}</span>
          </div>
          <span class="portrait-spark" aria-hidden="true"></span>
        </div>

        <div class="home-hero-copy">
          <div class="home-heading-row">
            <h1 id="home-title">안녕하세요,<br><span>김기열</span>입니다.</h1>
            <p class="home-field">${profile.title}</p>
          </div>
          <p class="home-position">클라우드 인프라를 구축하고 기술을 활용해 문제를 해결하는 신입 엔지니어, 김기열입니다.</p>
          <p class="home-intro">AWS와 Terraform 기반 인프라 구축, CI/CD 및 운영 자동화, AI 서비스 개발 경험을 바탕으로 안정적이고 효율적인 시스템을 만드는 데 관심이 있습니다.</p>
          <div class="home-hero-actions">
            ${link('/projects', '프로젝트 둘러보기', 'button button-primary')}
            ${link('/about', '저를 더 알아보기', 'button button-secondary')}
          </div>
        </div>
        <span class="hero-orbit hero-orbit-one" aria-hidden="true"></span>
        <span class="hero-orbit hero-orbit-two" aria-hidden="true"></span>
      </section>

      <section class="home-showcase" aria-labelledby="home-projects-title">
        <div class="home-section-heading">
          <div>
            <p class="home-section-note">실제로 만든 것들</p>
            <h2 id="home-projects-title">프로젝트를 소개할게요<span>!</span></h2>
          </div>
          ${link('/projects', '모든 프로젝트 보기', 'text-link')}
        </div>
        <div class="home-project-grid">
          ${featuredProjects.map(featuredProjectCard).join('')}
        </div>
      </section>

      <section class="home-about-teaser">
        <div class="teaser-mark" aria-hidden="true">G.</div>
        <p>클라우드 인프라와 AI 서비스,<br><strong>만들고 운영하는 과정을 좋아합니다.</strong></p>
        ${link('/experience', '경험과 배경 보기', 'teaser-link')}
      </section>
    </div>
  `;
}
