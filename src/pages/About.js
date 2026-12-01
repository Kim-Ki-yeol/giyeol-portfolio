import { asset, heading } from '../components/layout.js';
import { profile } from '../data/profile.js';

export function About() {
  return `
    <div class="about-page">
      ${heading('About Me', '소개')}

      <div class="about-top-grid">
        <section class="about-profile" aria-label="프로필">
          <div class="about-photo-wrap">
            <img class="profile-photo" src="${asset(profile.photo)}" alt="김기열 증명사진">
            <span class="about-photo-caption">Giyeol</span>
          </div>
          <div class="about-profile-details">
            <h2>${profile.name}</h2>
            <p>${profile.title}</p>
            <div class="profile-lines">
              <a href="mailto:${profile.email}">${profile.email}</a>
              <a href="${profile.github}" target="_blank" rel="noopener noreferrer">${profile.github}</a>
            </div>
          </div>
        </section>

        <div class="about-lead-card">
          <p class="about-lead">구축에서 끝나지 않고<br><span>운영과 복구까지 고민합니다.</span></p>
          <div class="inline-tags"><span>IaC</span><span>CI/CD</span><span>AI Agent</span><span>Troubleshooting</span></div>
        </div>
      </div>

      <section class="about-prose">
        <p>컴퓨터공학을 전공하고 KT 클라우드 인프라 전문가 양성 과정에서 AWS 기반 인프라 구축과 Terraform을 활용한 IaC, GitHub Actions 기반 CI/CD를 경험했습니다. AI-SRE Console 프로젝트에서는 서울·도쿄 멀티 리전 인프라와 재해 복구 자동화를 담당하며 운영 과정에서 발생한 문제를 분석하고 해결했습니다.</p>
        <p>Warm Standby와 K3s 프로젝트를 통해 인프라 상태 관리, 장애 전환 및 내부 네트워크 배포 경험을 쌓았습니다. 아주대학교 AI 부트캠프에서 Python 기반 데이터 분석, LangChain, RAG, AI Agent를 학습했으며, 이를 바탕으로 AI 기반 GitHub 이슈 관리 플랫폼인 IssueFlow AI를 직접 기획하고 개발했습니다.</p>
      </section>

      <section class="capabilities">
        <div class="capabilities-heading">
          <h2>관심 분야와 경험</h2>
        </div>
        <div class="capability-list">
          ${[
            ['Cloud Infrastructure', 'AWS 기반 멀티 리전 및 EKS 인프라 구축'],
            ['DevOps & Automation', 'IaC, CI/CD, 재해 복구 및 운영 자동화'],
            ['AI Service Development', 'LangChain 및 OpenAI API 기반 AI 서비스 개발'],
            ['Problem Solving', '장애 원인 분석 및 운영 절차 개선']
          ].map(([title, description]) => `
            <article class="capability-row">
              <h3>${title}</h3>
              <p>${description}</p>
            </article>
          `).join('')}
        </div>
      </section>
    </div>
  `;
}
