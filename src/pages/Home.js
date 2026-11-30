import { asset, link } from '../components/layout.js';
import { projects } from '../data/projects.js';
import { profile } from '../data/profile.js';

export function Home() {
  return `
    <section class="hero">
      <div class="hero-copy">
        <span class="pill">${profile.title}</span>
        <h1>클라우드 인프라를 구축하고<br>기술을 활용해 문제를 해결하는<br>신입 엔지니어, <em>김기열</em>입니다.</h1>
        <p>AWS와 Terraform 기반 인프라 구축, CI/CD 및 운영 자동화,<br>AI 서비스 개발 경험을 바탕으로<br>안정적이고 효율적인 시스템을 만드는 데 관심이 있습니다.</p>
        <div class="actions">
          ${link('/projects', '프로젝트 둘러보기 ↗', 'btn primary')}
          ${link('/experience', '학력 및 경험 보기 ↗', 'btn secondary')}
        </div>
        <div class="hero-tech">
          ${['AWS', 'Terraform', 'Kubernetes', 'GitHub Actions', 'Python', 'LangChain'].map((item) => `<span class="tech-chip">${item}</span>`).join('')}
        </div>
      </div>
      <div class="hero-art photo-panel">
        <div class="art-grid"></div>
        <img src="${asset(profile.photo)}" alt="김기열 증명사진" class="hero-portrait" onerror="this.style.display='none';this.nextElementSibling.style.display='block'">
        <div class="photo-fallback" style="display:none">assets/profile-photo.jpg 파일을 넣어주세요.</div>
        <div class="art-tag">Cloud · DevOps · AI</div>
      </div>
    </section>
    <section class="home-bottom">
      <div>
        <span class="eyebrow">Selected Work</span>
        <h2>인프라 구축부터<br>운영 자동화와 AI 서비스 개발까지</h2>
      </div>
      <div class="home-bottom-actions">
        ${link('/projects', `${projects.length}개 프로젝트 살펴보기 ↗`, 'text-link')}
        ${link('/about', '소개 더 알아보기 ↗', 'text-link')}
      </div>
    </section>
  `;
}
