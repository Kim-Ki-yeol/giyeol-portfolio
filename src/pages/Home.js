import { asset, link } from '../components/layout.js';
import { profile } from '../data/profile.js';

export function Home() {
  return `
    <div class="home-page">
      <section class="home-hero" aria-labelledby="home-title">
        <div class="home-portrait-card">
          <div class="home-portrait-frame">
            <img src="${asset(profile.photo)}" alt="김기열 증명사진" onerror="this.hidden=true;this.nextElementSibling.hidden=false">
            <p class="photo-fallback" hidden>assets/profile-photo.jpg 파일을 넣어주세요.</p>
          </div>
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
      </section>
    </div>
  `;
}
