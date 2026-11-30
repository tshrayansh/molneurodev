/**
 * People Page Renderer
 * Renders PI, Doctoral researchers, Fellows, Project students, Alumni, Minor project students, and Interns.
 */
import { fetchJson } from './config.js';

export async function initPeople() {
  const container = document.getElementById('people-content');
  if (!container) return;

  const data = await fetchJson('data/people.json');
  if (!data) {
    container.innerHTML = `
      <div class="callout-box" style="margin-block: 2rem;">
        <p>Unable to load member profiles dynamically. Please contact <a href="mailto:amrutha.swaminathan@iisertvm.ac.in">amrutha.swaminathan@iisertvm.ac.in</a>.</p>
      </div>
    `;
    return;
  }

  // 1. PI Section
  const pi = data.pi;
  const piHtml = `
    <div class="pi-block">
      <div class="pi-photo-col">
        <picture>
          <source srcset="${pi.photo}" type="image/webp">
          <img src="${pi.photo_fallback}" alt="${pi.name}" class="pi-photo" width="320" height="320">
        </picture>
        <div class="pi-contacts">
          <a href="mailto:${pi.email}" class="member-email" style="font-size:0.875rem;">
            ✉ ${pi.email}
          </a>
          <span style="font-family:var(--font-mono); font-size:0.8rem; color:var(--text-muted);">
            ☎ ${pi.phone}
          </span>
          <div style="display:flex; gap:1rem; margin-top:0.5rem;">
            <a href="${pi.links.scholar}" target="_blank" rel="noopener noreferrer" style="font-family:var(--font-mono); font-size:0.8rem;">Scholar ↗</a>
            <a href="${pi.links.linkedin}" target="_blank" rel="noopener noreferrer" style="font-family:var(--font-mono); font-size:0.8rem;">LinkedIn ↗</a>
            <a href="${pi.links.twitter}" target="_blank" rel="noopener noreferrer" style="font-family:var(--font-mono); font-size:0.8rem;">X / Twitter ↗</a>
          </div>
        </div>
      </div>
      <div class="pi-info-col">
        <span class="pi-role-tag">${pi.title}</span>
        <h2>${pi.name}</h2>
        <p class="lead-paragraph" style="margin-bottom:1.5rem; font-size:1.15rem;">${pi.short_bio}</p>
        <p style="font-size:1rem; line-height:1.65; margin-bottom:1.5rem;">${pi.full_bio}</p>
        
        <h4 style="font-size:1.1rem; margin-top:2rem; margin-bottom:0.75rem;">Academic & Research Trajectory</h4>
        <ul class="career-timeline">
          ${pi.career_timeline.map(item => `
            <li class="career-item">
              <div class="career-period">${item.period}</div>
              <div class="career-desc">${item.details}</div>
            </li>
          `).join('')}
        </ul>
        <p style="font-size:0.9rem; color:var(--text-muted); margin-top:1.5rem;">
          <em>Outside the lab:</em> ${pi.interests_outside}
        </p>
      </div>
    </div>
  `;

  // 2. Member Card Helper
  function renderMemberCard(m) {
    const photoHtml = m.photo ? `
      <picture>
        <source srcset="${m.photo}" type="image/webp">
        <img src="${m.photo_fallback}" alt="${m.name}" class="member-photo" loading="lazy" width="300" height="300">
      </picture>
    ` : `
      <div class="member-placeholder" aria-label="Photo placeholder">
        ${getInitials(m.name)}
      </div>
    `;

    const emailHtml = (m.show_email && m.email) ? `
      <a href="mailto:${m.email}" class="member-email" title="Email ${m.name}">
        ✉ ${m.email}
      </a>
    ` : '';

    return `
      <article class="member-card" id="${m.id}">
        <div class="member-photo-wrap">
          ${photoHtml}
        </div>
        <div class="member-body">
          <h3 class="member-name">${m.name}</h3>
          <div class="member-title">${m.title}</div>
          <p class="member-summary">${m.research_summary || ''}</p>
          
          <details class="member-details">
            <summary>Read bio</summary>
            <p class="member-bio-text">${m.full_bio}</p>
          </details>
          ${emailHtml}
        </div>
      </article>
    `;
  }

  function getInitials(name) {
    return name.split(' ').map(n => n[0]).filter(Boolean).slice(0, 2).join('');
  }

  // 3. Doctoral Researchers
  const docHtml = `
    <section class="member-group" style="margin-bottom:4rem;">
      <h3 style="border-bottom: 2px solid var(--border); padding-bottom: 0.5rem; margin-bottom: 1.5rem;">
        Doctoral Researchers
      </h3>
      <div class="people-grid">
        ${data.current_members.doctoral.map(renderMemberCard).join('')}
      </div>
    </section>
  `;

  // 4. Fellows
  const fellowHtml = `
    <section class="member-group" style="margin-bottom:4rem;">
      <h3 style="border-bottom: 2px solid var(--border); padding-bottom: 0.5rem; margin-bottom: 1.5rem;">
        Research Fellows
      </h3>
      <div class="people-grid">
        ${data.current_members.fellow.map(renderMemberCard).join('')}
      </div>
    </section>
  `;

  // 5. Project Students
  const projectHtml = `
    <section class="member-group" style="margin-bottom:4rem;">
      <h3 style="border-bottom: 2px solid var(--border); padding-bottom: 0.5rem; margin-bottom: 1.5rem;">
        Project Students
      </h3>
      <div class="people-grid">
        ${data.current_members.project_students.map(renderMemberCard).join('')}
      </div>
    </section>
  `;

  // 6. Alumni
  const alumniCards = data.alumni.map(a => {
    const photo = a.photo ? `
      <picture>
        <source srcset="${a.photo}" type="image/webp">
        <img src="${a.photo_fallback}" alt="${a.name}" class="alumni-photo" loading="lazy" width="80" height="80">
      </picture>
    ` : `
      <div class="alumni-placeholder">${getInitials(a.name)}</div>
    `;

    const dest = a.destination ? `
      <div class="alumni-dest">
        <span class="meta-label" style="font-size:0.7rem; display:block;">Now at:</span>
        ${a.destination}
      </div>
    ` : '';

    const honor = a.honors ? `
      <div class="alumni-honor">★ ${a.honors}</div>
    ` : '';

    return `
      <div class="alumni-card">
        ${photo}
        <h4 class="alumni-name">${a.name}</h4>
        <div class="alumni-role">${a.role} (${a.tenure})</div>
        ${dest}
        ${honor}
      </div>
    `;
  }).join('');

  const alumniHtml = `
    <section class="alumni-section" style="margin-bottom:4rem;">
      <h3 style="border-bottom: 2px solid var(--border); padding-bottom: 0.5rem; margin-bottom: 1.5rem;">
        Alumni
      </h3>
      <div style="margin-bottom:2rem; border:1px solid var(--border); border-radius:var(--radius-md); overflow:hidden;">
        <picture>
          <source srcset="${data.alumni_group_photo.webp}" type="image/webp">
          <img src="${data.alumni_group_photo.jpg}" alt="${data.alumni_group_photo.caption}" style="width:100%; max-height:450px; object-fit:cover;" loading="lazy">
        </picture>
        <p style="padding:0.75rem 1rem; font-size:0.85rem; color:var(--text-muted); background:#FFF; border-top:1px solid var(--border-light);">
          ${data.alumni_group_photo.caption}
        </p>
      </div>
      <div class="alumni-grid">
        ${alumniCards}
      </div>
    </section>
  `;

  // 7. Minor Project Students & Interns
  const minorHtml = data.minor_project_students.map(m => `
    <li>
      <span class="roster-name">${m.name}</span>
      <span class="roster-sub">${m.school} (${m.year})</span>
    </li>
  `).join('');

  const internHtml = data.interns.map(it => `
    <li>
      <span class="roster-name">${it.name}</span>
      <span class="roster-sub">${it.institution}</span>
    </li>
  `).join('');

  const rosterHtml = `
    <section class="roster-section" style="margin-bottom:2rem;">
      <h3 style="border-bottom: 2px solid var(--border); padding-bottom: 0.5rem; margin-bottom: 1.5rem;">
        Project Students & Interns
      </h3>
      <div class="simple-roster-grid">
        <div class="roster-card">
          <h4 style="margin-bottom:1rem; font-size:1.15rem; color:var(--accent);">Minor Project Students</h4>
          <ul class="roster-list">
            ${minorHtml}
          </ul>
        </div>
        <div class="roster-card">
          <h4 style="margin-bottom:1rem; font-size:1.15rem; color:var(--accent);">Summer & Research Interns</h4>
          <ul class="roster-list">
            ${internHtml}
          </ul>
        </div>
      </div>
    </section>
  `;

  container.innerHTML = piHtml + docHtml + fellowHtml + projectHtml + alumniHtml + rosterHtml;
}
