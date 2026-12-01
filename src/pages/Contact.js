import { heading } from '../components/layout.js';
import { profile } from '../data/profile.js';

export function Contact() {
  return `
    <div class="contact-page">
      <div class="contact-card">
        <div class="contact-intro">
          ${heading(
            'Contact',
            '연락처',
            '클라우드 인프라, DevOps 및 AI 서비스 개발 분야의 다양한 기회에 열려 있습니다.'
          )}
          <p class="contact-note">새로운 환경에서 배우고 함께 성장하고 싶습니다.</p>
        </div>
        <div class="contact-grid">
          <a class="contact-item" href="mailto:${profile.email}">
            <div>
              <small>이메일</small>
              <b>${profile.email}</b>
            </div>
            <span class="contact-arrow" aria-hidden="true">↗</span>
          </a>

          <a class="contact-item" href="${profile.github}" target="_blank" rel="noopener noreferrer">
            <div>
              <small>GitHub</small>
              <b>${profile.github}</b>
            </div>
            <span class="contact-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </div>
  `;
}
