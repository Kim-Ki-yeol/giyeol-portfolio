import { asset, heading } from '../components/layout.js';
import { education, awards, certifications } from '../data/profile.js';

export function Experience() {
  return `
    <div class="experience-page">
      ${heading('Experience', '학력 및 경험')}
      <div class="experience-grid">
        <section class="timeline-card">
          <h2>학력 및 교육</h2>
          <div class="timeline">
            ${education.map(({ period, name, detail }) => `
              <article class="timeline-item">
                <small>${period}</small>
                <div>
                  <h3>${name}</h3>
                  <p>${detail}</p>
                </div>
              </article>
            `).join('')}
          </div>
        </section>

        <div class="exp-right">
          <section class="timeline-card award-section">
            <h2>수상 내역 및 상장</h2>
            <div class="award-list">
              ${awards.map((award) => `
                <article class="award-item">
                  <a class="award-image-link" href="${asset(award.image)}" target="_blank" rel="noopener noreferrer">
                    <img src="${asset(award.image)}" alt="${award.title} 상장 이미지" loading="lazy">
                  </a>
                  <div>
                    <small>${award.date}</small>
                    <h3>${award.title}</h3>
                    <p>${award.description}</p>
                    <a class="text-link" href="${asset(award.image)}" target="_blank" rel="noopener noreferrer">상장 원본 보기 ↗</a>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
          <section class="timeline-card">
            <h2>자격증 및 인증</h2>
            <div class="timeline">
              ${certifications.map(({ date, title, detail }) => `
                <article class="timeline-item">
                  <small>${date}</small>
                  <div>
                    <h3>${title}</h3>
                    <p>${detail}</p>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>
          <section class="interest-card">
            <h2>관심 분야</h2>
            <p>Cloud Infrastructure · DevOps · IaC · CI/CD · Disaster Recovery · AI Agent · AI Service Development</p>
          </section>
        </div>
      </div>
    </div>
  `;
}
