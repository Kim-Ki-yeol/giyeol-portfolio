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
          <p class="about-lead">클라우드 인프라부터<br><span>AI 서비스 개발과 업무 자동화까지</span></p>
          <div class="inline-tags"><span>IaC</span><span>CI/CD</span><span>AI Agent</span><span>Troubleshooting</span></div>
        </div>
      </div>

      <section class="about-prose">
        <p>컴퓨터공학을 전공하고 KT 클라우드 인프라 전문가 양성 과정에서 AWS 기반 인프라 구축과 Terraform을 활용한 IaC, GitHub Actions 기반 CI/CD를 경험했습니다. AI-SRE Console 프로젝트에서는 서울·도쿄 멀티 리전 인프라와 재해 복구 자동화를 담당하며 운영 과정에서 발생한 문제를 분석하고 해결했습니다.</p>
        <p>Warm Standby와 K3s 프로젝트에서 AWS 인프라 구성 및 개선, GitOps와 CI/CD 기반 배포 자동화를 경험했습니다. 아주대학교 AI 개발자 및 서비스 전문가 과정에서 Python 기반 데이터 분석, LangChain, RAG, AI Agent, MCP를 학습했으며, OpenAI API와 GitHub REST API를 활용한 IssueFlow AI를 기획하고 개발했습니다.</p>
      </section>

      <section class="capabilities">
        <div class="capabilities-heading">
          <h2>관심 분야와 경험</h2>
        </div>
        <div class="capability-list">
          ${[
            ['Cloud Infrastructure', 'AWS 기반 멀티 리전 및 EKS 인프라 구축'],
            ['DevOps & Automation', 'IaC, CI/CD, 재해 복구 및 운영 자동화'],
            ['AI Service Development', 'LangChain 및 OpenAI API 기반 AI 분석 기능과 사용자 승인 기반 업무 자동화'],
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
