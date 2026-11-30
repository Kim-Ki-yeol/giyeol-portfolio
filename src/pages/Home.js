import { asset, link } from '../components/layout.js';
import { profile } from '../data/profile.js';

export function Home() {
  return `
    <section class="home-page">
      <aside class="home-aside">
        <figure class="home-portrait">
          <img src="${asset(profile.photo)}" alt="김기열 증명사진" onerror="this.hidden=true;this.nextElementSibling.hidden=false">
          <p class="photo-fallback" hidden>assets/profile-photo.jpg 파일을 넣어주세요.</p>
        </figure>
        <p class="home-specialty">${profile.title}</p>
      </aside>

      <div class="home-main-copy">
        <h1>클라우드 인프라를 구축하고 기술을 활용해 문제를 해결하는 신입 엔지니어, 김기열입니다.</h1>
        <p class="home-intro">AWS와 Terraform 기반 인프라 구축, CI/CD 및 운영 자동화, AI 서비스 개발 경험을 바탕으로 안정적이고 효율적인 시스템을 만드는 데 관심이 있습니다.</p>
        <nav class="home-links" aria-label="관련 페이지">
          ${link('/projects', '프로젝트 둘러보기')}
          <span aria-hidden="true"></span>
          ${link('/experience', '학력 및 경험 보기')}
        </nav>
      </div>
    </section>
  `;
}
