/**
 * Molecular Neurodevelopment Lab (MNDL)
 * People Page Renderer (Addendum A: A5.3)
 *
 * Sample Card & Tube Label interface for laboratory personnel and alumni.
 * Tape colours:
 *   - PhD Researcher = .tape-black
 *   - Research Fellow = .tape-blue
 *   - Project Student = .tape-clear
 */

import { fetchJson } from './config.js';

export async function initPeople() {
  const container = document.getElementById('people-content');
  if (!container) return;

  const data = await fetchJson('data/people.json');
  if (!data) {
    container.innerHTML = `
      <div class="callout-box" style="margin-block: 2rem;">
        <p>Unable to load personnel records dynamically. Please contact <a href="mailto:amrutha.swaminathan@iisertvm.ac.in">amrutha.swaminathan@iisertvm.ac.in</a>.</p>
      </div>
    `;
    return;
  }

  let personCounter = 1;

  // 1. PI Section (Amrutha Swaminathan)
  const pi = data.pi;
  const piHtml = `
    <section class="section-bench" style="border-bottom: 1.5px solid var(--rule); padding-bottom: 3.5rem;">
      <div class="section-marker">
        <span class="tape tape-black tape-tilt-1">MNDL-02 / PRINCIPAL INVESTIGATOR</span>
      </div>
      <div class="pi-block" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 3rem; align-items: start; margin-top: 1.5rem;">
        <div class="pi-photo-col" style="max-width: 340px;">
          <div style="background-color: var(--plate); padding: 0.75rem; border: 1.5px solid var(--ink); border-radius: var(--radius-md);">
            <picture>
              <source srcset="${pi.photo}" type="image/webp">
              <img src="${pi.photo_fallback}" alt="${pi.name}" class="pi-photo" width="320" height="320" style="width: 100%; aspect-ratio: 1/1; object-fit: cover; border: 1.5px solid var(--ink); border-radius: var(--radius-sm);">
            </picture>
            <div style="margin-top: 0.75rem; display: flex; justify-content: space-between; align-items: center; font-family: var(--font-mono); font-size: 0.75rem;">
              <span>MNDL-PI</span>
              <span class="tape tape-black">PRINCIPAL INVESTIGATOR</span>
            </div>
          </div>

          <div style="margin-top: 1.25rem; font-family: var(--font-mono); font-size: 0.8rem; line-height: 1.6;">
            <div><strong>Email:</strong> <a href="mailto:${pi.email}">${pi.email}</a></div>
            <div><strong>Phone:</strong> ${pi.phone}</div>
            <div style="margin-top: 0.5rem; display: flex; gap: 0.75rem;">
              <a href="${pi.links.scholar}" target="_blank" rel="noopener">Scholar &rarr;</a>
              <a href="${pi.links.linkedin}" target="_blank" rel="noopener">LinkedIn &rarr;</a>
              <a href="${pi.links.twitter}" target="_blank" rel="noopener">X &rarr;</a>
            </div>
          </div>
        </div>

        <div class="pi-info-col">
          <h2 style="font-size: 2.6rem; margin-bottom: 0.5rem;">${pi.name}</h2>
          <p class="lead-paragraph" style="font-size: 1.2rem; margin-bottom: 1.25rem; color: var(--ink);">
            ${pi.short_bio}
          </p>
          <p style="font-size: 1rem; line-height: 1.65; margin-bottom: 1.5rem; color: var(--ink-muted);">
            ${pi.full_bio}
          </p>

          <h3 style="font-size: 1.2rem; margin-top: 2rem; margin-bottom: 1rem;">Academic &amp; Research Trajectory</h3>
          <ul style="list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.75rem;">
            ${pi.career_timeline.map(item => `
              <li style="display: flex; gap: 1rem; font-size: 0.95rem; border-left: 2px solid var(--ink); padding-left: 1rem;">
                <span style="font-family: var(--font-mono); font-size: 0.85rem; font-weight: 600; min-width: 90px; color: var(--ink);">${item.period}</span>
                <span style="color: var(--ink-muted);">${item.details}</span>
              </li>
            `).join('')}
          </ul>

          <p style="font-size: 0.88rem; color: var(--ink-muted); margin-top: 1.5rem; font-style: italic;">
            Outside the lab: ${pi.interests_outside}
          </p>
        </div>
      </div>
    </section>
  `;

  // 2. Sample Card / Tube Label Generator for Current Members
  function renderMemberSampleCard(m, roleCategory) {
    const pId = `MNDL-P${personCounter.toString().padStart(2, '0')}`;
    personCounter++;

    let tapeClass = 'tape-clear';
    let roleText = m.title;
    if (roleCategory === 'doctoral') {
      tapeClass = 'tape-black';
      roleText = 'PHD RESEARCHER';
    } else if (roleCategory === 'fellow') {
      tapeClass = 'tape-blue';
      roleText = 'RESEARCH FELLOW';
    } else if (roleCategory === 'project') {
      tapeClass = 'tape-clear';
      roleText = 'PROJECT STUDENT';
    }

    const photoHtml = m.photo ? `
      <picture>
        <source srcset="${m.photo}" type="image/webp">
        <img src="${m.photo_fallback}" alt="${m.name}" class="member-photo" loading="lazy" width="300" height="300" 
             style="width: 100%; aspect-ratio: 1/1; object-fit: cover; border: 1.5px solid var(--ink); border-radius: var(--radius-sm);">
      </picture>
    ` : `
      <div style="width: 100%; aspect-ratio: 1/1; background-color: var(--plate); border: 1.5px solid var(--ink); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; font-family: var(--font-mono); font-size: 1.5rem; color: var(--ink-muted);">
        ${getInitials(m.name)}
      </div>
    `;

    const emailHtml = (m.show_email && m.email) ? `
      <div style="margin-top: 0.75rem; font-family: var(--font-mono); font-size: 0.78rem;">
        <a href="mailto:${m.email}" style="color: var(--blue);">✉ ${m.email}</a>
      </div>
    ` : '';

    return `
      <article class="sample-card tube-label" id="${m.id}" style="background-color: var(--well); border: 1.5px solid var(--ink); border-radius: var(--radius-md); padding: 1.25rem; display: flex; flex-direction: column; justify-content: space-between;">
        <div>
          <!-- Tube Header -->
          <div class="tube-header" style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px dashed var(--rule); padding-bottom: 0.5rem; margin-bottom: 0.75rem;">
            <span class="tube-id" style="font-family: var(--font-mono); font-size: 0.78rem; font-weight: 600; letter-spacing: 0.06em;">${pId}</span>
            <span class="tape ${tapeClass}">${roleText}</span>
          </div>

          <!-- Photo with Ink Outline -->
          <div style="margin-bottom: 0.85rem;">
            ${photoHtml}
          </div>

          <!-- Name & Official Title -->
          <h3 style="font-family: var(--font-display); font-size: 1.6rem; font-weight: 400; margin-bottom: 0.25rem; line-height: 1.1;">${m.name}</h3>
          <div class="meta-label" style="margin-bottom: 0.75rem; font-size: 0.72rem;">${m.title}</div>

          <!-- One-line research interest -->
          <p style="font-size: 0.88rem; color: var(--ink); line-height: 1.5; margin-bottom: 0.75rem;">
            ${m.research_summary || ''}
          </p>

          <!-- Expandable Bio -->
          <details style="margin-top: 0.5rem; font-size: 0.85rem;">
            <summary style="font-family: var(--font-mono); font-size: 0.75rem; cursor: pointer; color: var(--blue);">Read bio &rarr;</summary>
            <p style="margin-top: 0.5rem; color: var(--ink-muted); line-height: 1.5;">${m.full_bio}</p>
          </details>
        </div>

        ${emailHtml}
      </article>
    `;
  }

  function getInitials(name) {
    return name.split(' ').map(n => n[0]).filter(Boolean).slice(0, 2).join('');
  }

  // 3. Doctoral Researchers
  const docHtml = `
    <section class="section-bench" style="border-bottom: 1.5px solid var(--rule); padding-block: 3rem;">
      <div class="section-marker">
        <span class="tape tape-black">DOCTORAL RESEARCHERS</span>
      </div>
      <h2 style="margin-bottom: 1.5rem;">PhD Students</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem;">
        ${data.current_members.doctoral.map(m => renderMemberSampleCard(m, 'doctoral')).join('')}
      </div>
    </section>
  `;

  // 4. Research Fellows
  const fellowHtml = `
    <section class="section-bench" style="border-bottom: 1.5px solid var(--rule); padding-block: 3rem;">
      <div class="section-marker">
        <span class="tape tape-blue">POSTDOCTORAL / RESEARCH FELLOWS</span>
      </div>
      <h2 style="margin-bottom: 1.5rem;">Fellows</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem;">
        ${data.current_members.fellow.map(m => renderMemberSampleCard(m, 'fellow')).join('')}
      </div>
    </section>
  `;

  // 5. Project Students
  const projectHtml = `
    <section class="section-bench" style="border-bottom: 1.5px solid var(--rule); padding-block: 3rem;">
      <div class="section-marker">
        <span class="tape tape-clear">MASTER'S &amp; PROJECT RESEARCHERS</span>
      </div>
      <h2 style="margin-bottom: 1.5rem;">Project Students</h2>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem;">
        ${data.current_members.project_students.map(m => renderMemberSampleCard(m, 'project')).join('')}
      </div>
    </section>
  `;

  // 6. Alumni
  const alumniCards = data.alumni.map(a => {
    const photo = a.photo ? `
      <picture>
        <source srcset="${a.photo}" type="image/webp">
        <img src="${a.photo_fallback}" alt="${a.name}" loading="lazy" width="80" height="80" 
             style="width: 72px; height: 72px; aspect-ratio: 1/1; object-fit: cover; border: 1.5px solid var(--ink); border-radius: var(--radius-sm); flex-shrink: 0;">
      </picture>
    ` : `
      <div style="width: 72px; height: 72px; background-color: var(--plate); border: 1.5px solid var(--ink); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; font-family: var(--font-mono); font-size: 1.1rem; flex-shrink: 0;">
        ${getInitials(a.name)}
      </div>
    `;

    const dest = a.destination ? `
      <div style="margin-top: 0.35rem; font-size: 0.82rem; color: var(--ink);">
        <strong style="font-family: var(--font-mono); font-size: 0.72rem; text-transform: uppercase;">Now at:</strong> ${a.destination}
      </div>
    ` : '';

    const honor = a.honors ? `
      <div style="margin-top: 0.25rem; font-size: 0.8rem; color: var(--amber-text); font-weight: 600;">★ ${a.honors}</div>
    ` : '';

    return `
      <div class="alumni-card" style="background-color: var(--well); border: 1.5px solid var(--rule); border-radius: var(--radius-md); padding: 1rem; display: flex; gap: 1rem; align-items: center;">
        ${photo}
        <div>
          <h4 style="font-family: var(--font-display); font-size: 1.3rem; font-weight: 400; margin-bottom: 0.15rem;">${a.name}</h4>
          <div class="meta-label" style="font-size: 0.72rem;">${a.role} · ${a.tenure}</div>
          ${dest}
          ${honor}
        </div>
      </div>
    `;
  }).join('');

  const alumniHtml = `
    <section class="section-bench" style="border-bottom: 1.5px solid var(--rule); padding-block: 3rem;">
      <div class="section-marker">
        <span class="tape tape-black">LAB ALUMNI</span>
      </div>
      <h2 style="margin-bottom: 1.5rem;">Alumni</h2>

      <div style="margin-bottom: 2rem; border: 1.5px solid var(--ink); border-radius: var(--radius-md); overflow: hidden; background-color: var(--well);">
        <picture>
          <source srcset="${data.alumni_group_photo.webp}" type="image/webp">
          <img src="${data.alumni_group_photo.jpg}" alt="${data.alumni_group_photo.caption}" style="width: 100%; max-height: 480px; object-fit: cover;" loading="lazy">
        </picture>
        <p style="padding: 0.85rem 1.25rem; font-family: var(--font-mono); font-size: 0.8rem; color: var(--ink-muted); margin: 0; border-top: 1px solid var(--rule); background-color: var(--plate);">
          ${data.alumni_group_photo.caption}
        </p>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem;">
        ${alumniCards}
      </div>
    </section>
  `;

  // 7. Minor Project Students & Interns
  const minorHtml = data.minor_project_students.map(m => `
    <li style="padding-block: 0.35rem; border-bottom: 1px solid var(--rule); display: flex; justify-content: space-between; font-size: 0.88rem;">
      <strong>${m.name}</strong>
      <span class="meta-label">${m.school} (${m.year})</span>
    </li>
  `).join('');

  const internHtml = data.interns.map(it => `
    <li style="padding-block: 0.35rem; border-bottom: 1px solid var(--rule); display: flex; justify-content: space-between; font-size: 0.88rem;">
      <strong>${it.name}</strong>
      <span class="meta-label">${it.institution}</span>
    </li>
  `).join('');

  const rosterHtml = `
    <section class="section-bench" style="padding-block: 3rem;">
      <div class="section-marker">
        <span class="tape tape-clear">ACADEMIC ROSTERS</span>
      </div>
      <h2 style="margin-bottom: 1.5rem;">Project Students &amp; Interns</h2>
      
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 2rem;">
        <div style="background-color: var(--well); border: 1.5px solid var(--ink); border-radius: var(--radius-md); padding: 1.5rem;">
          <h3 style="font-size: 1.15rem; margin-bottom: 1rem;">Minor Project Students</h3>
          <ul style="list-style: none; padding: 0;">
            ${minorHtml}
          </ul>
        </div>

        <div style="background-color: var(--well); border: 1.5px solid var(--ink); border-radius: var(--radius-md); padding: 1.5rem;">
          <h3 style="font-size: 1.15rem; margin-bottom: 1rem;">Summer &amp; Research Interns</h3>
          <ul style="list-style: none; padding: 0;">
            ${internHtml}
          </ul>
        </div>
      </div>
    </section>
  `;

  container.innerHTML = piHtml + docHtml + fellowHtml + projectHtml + alumniHtml + rosterHtml;
}
