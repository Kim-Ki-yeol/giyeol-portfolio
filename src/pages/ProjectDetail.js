import { asset, link } from '../components/layout.js';
import { troubleshooting } from '../data/troubleshooting.js';

function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function issueArticle(issue) {
  return `
    <article class="troubleshooting-item">
      <h3>${escapeHtml(issue.title)}</h3>
      <dl class="troubleshooting-flow">
        <div>
          <dt>문제 상황</dt>
          <dd>${escapeHtml(issue.problem)}</dd>
        </div>
        <div>
          <dt>원인 분석</dt>
          <dd>${escapeHtml(issue.cause)}</dd>
        </div>
        <div>
          <dt>해결 과정</dt>
          <dd>
            ${escapeHtml(issue.solution)}
            ${issue.command ? `<pre class="code-sample"><code>${escapeHtml(issue.command)}</code></pre>` : ''}
          </dd>
        </div>
        <div>
          <dt>해결 결과</dt>
          <dd>${escapeHtml(issue.result)}</dd>
        </div>
      </dl>
      ${issue.lesson ? `<p class="lesson"><strong>배운 점</strong>${escapeHtml(issue.lesson)}</p>` : ''}
    </article>
  `;
}

function architectureGallery(project) {
  const images = project.images?.length
    ? project.images
    : project.image
      ? [{ title: '시스템 아키텍처', src: project.image }]
      : [];

  if (!images.length) return '';

  return `
    <section class="case-artifacts" aria-labelledby="case-architecture">
      <div class="case-section-heading">
        <h2 id="case-architecture">${images.length > 1 ? '아키텍처 구성' : '시스템 아키텍처'}</h2>
        ${images.length > 1 ? '<p>운영 상태별 구성을 원본 비율로 비교합니다.</p>' : ''}
      </div>
      <div class="architecture-gallery ${images.length > 1 ? 'architecture-gallery-multiple' : ''}">
        ${images.map((image) => `
          <figure class="architecture-figure">
            <figcaption>
              <span>${escapeHtml(image.title || '시스템 아키텍처')}</span>
              <a href="${asset(image.src)}" target="_blank" rel="noopener noreferrer">원본 크게 보기</a>
            </figcaption>
            ${image.description ? `<p class="arch-description">${escapeHtml(image.description)}</p>` : ''}
            <a class="architecture-image-link" href="${asset(image.src)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(project.title)} - ${escapeHtml(image.title || '시스템 아키텍처')} 원본 이미지 열기">
              <img src="${asset(image.src)}" alt="${escapeHtml(project.title)} - ${escapeHtml(image.title || '시스템 아키텍처')}" loading="lazy">
            </a>
          </figure>
        `).join('')}
      </div>
    </section>
  `;
}

function getYouTubeId(url) {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.toLowerCase();

    if (hostname === 'youtu.be' || hostname === 'www.youtu.be') {
      return parsed.pathname.split('/')[1] || '';
    }

    if (['youtube.com', 'www.youtube.com', 'm.youtube.com'].includes(hostname)) {
      if (parsed.pathname === '/watch') return parsed.searchParams.get('v') || '';
      const match = parsed.pathname.match(/^\/(?:embed|shorts|live)\/([a-zA-Z0-9_-]{11})/);
      return match ? match[1] : '';
    }

    return '';
  } catch {
    return '';
  }
}

function videoGallery(project) {
  if (!project.videos?.length) return '';

  return `
    <section class="detail-section video-section">
      <h2>프로젝트 시연 영상</h2>
      <p class="section-intro">${escapeHtml(project.videoIntro || '영상으로 실제 구축 및 장애 복구 과정을 확인할 수 있습니다.')}</p>
      <div class="video-grid ${project.embedVideo ? 'video-grid-embedded' : ''}">
        ${project.videos.map((video) => {
          const videoId = getYouTubeId(video.url);

          return `
            <article class="video-card">
              ${project.embedVideo && /^[a-zA-Z0-9_-]{11}$/.test(videoId) ? `
                <iframe class="demo-embed" src="https://www.youtube-nocookie.com/embed/${videoId}" title="${escapeHtml(video.title)}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
              ` : `
                <a class="video-thumbnail" href="${escapeHtml(video.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHtml(video.title)} 영상 보기">
                  ${videoId ? `<img src="https://i.ytimg.com/vi/${videoId}/hqdefault.jpg" alt="${escapeHtml(video.title)} 유튜브 미리보기" loading="lazy">` : ''}
                  <span class="video-play" aria-hidden="true"></span>
                </a>
              `}
              <div class="video-card-body">
                <h3>${escapeHtml(video.title)}</h3>
                <a href="${escapeHtml(video.url)}" target="_blank" rel="noopener noreferrer" class="text-link">YouTube에서 시연 영상 보기</a>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    </section>
  `;
}

export function ProjectDetail(project) {
  const issues = troubleshooting[project.id] || [];
  const repositoryLinks = [...(project.links || [])];
  if (project.repository && !repositoryLinks.some(([, url]) => url === project.repository)) {
    repositoryLinks.push(['GitHub Repository', project.repository]);
  }

  return `
    <article class="project-case">
      <nav class="detail-back" aria-label="프로젝트 탐색">
        ${link('/projects', '프로젝트 목록으로 돌아가기')}
      </nav>

      <header class="case-header">
        <div class="case-heading">
          <h1>${escapeHtml(project.title)}</h1>
          <p>${escapeHtml(project.subtitle)}</p>
        </div>
        <dl class="case-meta">
          <div><dt>기간</dt><dd>${escapeHtml(project.period)}</dd></div>
          <div><dt>팀 구성</dt><dd>${escapeHtml(project.team)}</dd></div>
        </dl>
      </header>

      <div class="case-tags" aria-label="사용 기술">
        ${(project.tags || []).map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}
      </div>

      ${architectureGallery(project)}

      <section class="case-overview">
        <div class="case-overview-copy">
          <h2>프로젝트 개요</h2>
          <p>${escapeHtml(project.intro)}</p>
        </div>
        <div class="case-role">
          <h2>담당 역할</h2>
          <p>${escapeHtml(project.role)}</p>
        </div>
      </section>

      ${repositoryLinks.length ? `
        <nav class="project-links" aria-label="프로젝트 저장소">
          ${repositoryLinks.map(([label, url]) => `
            <a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>
          `).join('')}
        </nav>
      ` : ''}

      <section class="detail-section">
        <h2>주요 구현 내용</h2>
        <ul class="implementation-list">
          ${(project.tasks || []).map((task) => `<li>${escapeHtml(task)}</li>`).join('')}
        </ul>
      </section>

      ${issues.length ? `
        <section class="detail-section">
          <h2>트러블슈팅</h2>
          <p class="section-intro">프로젝트 진행 중 발생한 문제와 해결 과정을 정리했습니다.</p>
          <div class="troubleshooting-list">
            ${issues.map(issueArticle).join('')}
          </div>
        </section>
      ` : ''}

      <section class="detail-section">
        <h2>프로젝트 성과</h2>
        <ul class="result-list">
          ${(project.results || []).map((result) => `<li>${escapeHtml(result)}</li>`).join('')}
        </ul>
      </section>

      ${videoGallery(project)}

      <div class="detail-actions">
        ${link('/projects', '다른 프로젝트 보기', 'text-link')}
      </div>
    </article>
  `;
}
