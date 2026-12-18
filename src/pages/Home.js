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
          <p class="home-position">클라우드 인프라에 대한 이해를 바탕으로 AI 서비스 개발과 업무 자동화에 관심을 가진 신입 엔지니어 김기열입니다.</p>
          <p class="home-intro">AWS, Terraform, GitHub Actions 기반 인프라 구축 경험과 Python, LangChain, OpenAI API를 활용한 AI 서비스 개발 경험을 바탕으로 성장하고자 합니다.</p>
          <div class="home-hero-actions">
            ${link('/projects', '프로젝트 둘러보기', 'button button-primary')}
            ${link('/about', '저를 더 알아보기', 'button button-secondary')}
          </div>
        </div>
      </section>
    </div>
  `;
}
