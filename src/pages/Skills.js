import { heading, link } from '../components/layout.js';
import { skills } from '../data/profile.js';

export function Skills() {
  return `
    <div class="skills-page">
      ${heading('Tech Stack', '기술 스택', '교육과 프로젝트를 통해 학습하고 활용한 기술을 분야별로 정리했습니다.')}
      <div class="skills-grid">
        ${skills.map(({ group, items }, index) => `
          <article class="skill-card skill-card-${index + 1}">
            <h2>${group}</h2>
            <div class="skill-chips">
              ${items.split('·').map((item) => `<span>${item.trim()}</span>`).join('')}
            </div>
          </article>
        `).join('')}
      </div>
      <div class="note-card">
        <div>
          <h3>기술을 활용한 문제 해결과 개선</h3>
          <p>클라우드 인프라 구축, 재해 복구 자동화, AI 서비스 개발 과정에서 발생한 문제를 분석하고 해결한 경험을 프로젝트 상세 페이지에 정리했습니다.</p>
        </div>
        ${link('/projects', '프로젝트에서 확인하기 ↗', 'text-link')}
      </div>
    </div>
  `;
}
