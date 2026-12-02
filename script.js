const aboutTrigger = document.querySelector('.about-trigger');
const aboutSkills = document.querySelector('.about-skills');
const aboutSection = document.querySelector('.about-page-section');
const photographyTrigger = document.querySelector('.photography-trigger');
const photoGallery = document.querySelector('.photo-gallery');
document.querySelector('.contact-link')?.remove();
const skillsNav = document.querySelector('a.nav-capsule[href="#skills"]');
if (skillsNav) skillsNav.innerHTML = '<span>03</span>Languages &amp; Skills';

if (aboutTrigger) aboutTrigger.addEventListener('click', () => {
  const isOpen = aboutSkills.classList.toggle('is-visible');
  aboutTrigger.setAttribute('aria-expanded', String(isOpen));
  aboutSection.classList.toggle('is-about-open', isOpen);
  if (!isOpen) { photoGallery.classList.remove('is-visible'); photographyTrigger.setAttribute('aria-expanded', 'false'); }
});
if (photographyTrigger) photographyTrigger.addEventListener('click', () => {
  const isOpen = photoGallery.classList.toggle('is-visible');
  photographyTrigger.setAttribute('aria-expanded', String(isOpen));
});

const characters = document.querySelectorAll('.character');
const capsules = [...document.querySelectorAll('.nav-capsule')];
const experienceCharacter = document.querySelector('.experience-character-link');
const experienceMini = experienceCharacter?.querySelector('.experience-character-mini');
const experienceEntries = document.querySelectorAll('#experience .cv-list article');
if (experienceEntries[1]) {
  const previousRole = experienceEntries[1];
  previousRole.querySelector('span').textContent = '08/2025';
  previousRole.querySelector('strong').textContent = 'Advertising Content Planning';
  previousRole.querySelector('p').innerHTML = "1. Brand Content Operations: Managed Scorpify's promotional content and cross-platform strategies across Instagram, TikTok and Amazon, enhancing brand visibility and product appeal.<br>2. Project Coordination &amp; Execution: Independently produced 30+ promotional videos, managing end-to-end production from creative planning and filming to photo retouching and video editing, ensuring timely delivery.<br>3. Commercial Visual Marketing: Transformed product selling points into compelling promotional visuals through creative styling and visual storytelling, supporting social media campaigns and e-commerce listings.";
}
const experienceList = document.querySelector('#experience .cv-list');
if (experienceList && !experienceList.querySelector('[data-extra-experience]')) {
  const extraExperience = document.createElement('article');
  extraExperience.dataset.extraExperience = 'true';
  extraExperience.innerHTML = `<span>07/2024 – 08/2024</span><strong>New Media Operations Specialist</strong><p>1. Social Media Operations &amp; Content Planning: Managed social media operations and content strategies, developing promotional plans based on consumer needs, product positioning and market trends to enhance brand visibility and audience reach.<br>2. Advertising Campaigns &amp; Project Coordination: Coordinated 10+ advertising campaigns, delivering 25+ promotional videos and 40+ marketing assets across creative planning, production and post-production.<br>3. Marketing Analytics &amp; Performance Optimisation: Analysed performance data to optimise content strategies, generating 5,000+ impressions and supporting sales growth and conversions.</p>`;
  experienceList.appendChild(extraExperience);
}
const educationSection = document.querySelector('#education');
const educationCard = educationSection?.querySelector('.education-card');
educationSection?.querySelectorAll('.section-kicker').forEach((kicker) => kicker.remove());
if (educationCard) {
  educationCard.querySelector('span').textContent = '09/2022-06/2026  |  Guangzhou';
  educationCard.querySelector('strong').textContent = 'Zhujiang College, South China Agricultural University';
  educationCard.querySelector('p').innerHTML = 'Bachelor of Fine Arts · Awards: National Youth Photography Contest - Award of Excellence<br>Member of Guangdong Young Photographers Association (GDYPA)';
  if (!educationSection.querySelector('[data-lingnan-education]')) {
    const lingnanCard = document.createElement('div');
    lingnanCard.className = 'education-card';
    lingnanCard.dataset.lingnanEducation = 'true';
    lingnanCard.innerHTML = '<span>09/2026 – Present | Hong Kong</span><strong>Lingnan University</strong><p>Master of Science in Arts Technology and Business (MScATB)</p>';
    educationSection.appendChild(lingnanCard);
  }
}
const skillsSection = document.querySelector('#skills');
if (skillsSection) {
  skillsSection.querySelectorAll('.section-kicker').forEach((kicker) => kicker.remove());
  const skillsHeading = skillsSection.querySelector('h2');
  if (skillsHeading) skillsHeading.innerHTML = '<span>Languages</span><em>&amp;</em><span>Skills</span>';
  const skillItems = skillsSection.querySelectorAll('.skill-grid > div');
  if (skillItems[0]) {
    skillItems[0].querySelector('strong').textContent = 'English (IELTS 6.0), Cantonese (Native) & Mandarin (Native)';
  }
  if (skillItems[1]) {
    skillItems[1].querySelector('strong').innerHTML = 'Media Operation: Content Strategy &amp; Creative Production, Platform Rules &amp; Operational Expertise, User Empathy &amp; Audience Insight<br>Shooting: Portraiture, Outdoor Portrait Photography, Event &amp; Venue Photography, Product Still-life Photography<br>Post-Production: Photopea / Lightroom / CapCut / Figma (Own equipment: Sony A7C II)';
  }
}
function updateCharacters(x, y) {
  characters.forEach((character) => {
    const rect = character.querySelector('.head').getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    // Let the complete eye drift a little with the pointer, while keeping
    // the pupil's stronger, existing movement inside the white eye socket.
    const eyeWholeX = Math.max(-2, Math.min(2, (x - centerX) / 180));
    const eyeWholeY = Math.max(-1.5, Math.min(1.5, (y - centerY) / 180));
    character.style.setProperty('--eye-whole-x', `${eyeWholeX}px`);
    character.style.setProperty('--eye-whole-y', `${eyeWholeY}px`);

    // Only the horizontal pointer distance affects the figure's lean.
    const bodyTilt = Math.max(-4, Math.min(4, (x - centerX) / 75));
    character.style.setProperty('--body-tilt', `${bodyTilt}deg`);
    const angle = Math.atan2(y - centerY, x - centerX);
    const distance = Math.min(4, Math.hypot(x - centerX, y - centerY) / 55);
    character.style.setProperty('--eye-x', `${Math.cos(angle) * distance}px`);
    character.style.setProperty('--eye-y', `${Math.sin(angle) * distance}px`);
  });
  const aimedAtCapsule = capsules.some((capsule) => {
    const rect = capsule.getBoundingClientRect();
    return x >= rect.left - 30 && x <= rect.right + 30 && y >= rect.top - 30 && y <= rect.bottom + 30;
  });
  characters.forEach((character) => character.classList.toggle('toward-capsule', aimedAtCapsule));
}
function updateExperienceCharacter(x, y) {
  if (!experienceCharacter || !experienceMini) return;
  // Use the link's stable position so the hopping face cannot move its own hover target.
  const rect = experienceCharacter.getBoundingClientRect();
  const radius = experienceMini.offsetWidth / 2;
  const centerX = rect.left + radius;
  const centerY = rect.top + radius;
  const miniEyeX = Math.max(-1.2, Math.min(1.2, (x - centerX) / 110));
  const miniEyeY = Math.max(-0.9, Math.min(0.9, (y - centerY) / 110));
  experienceCharacter.style.setProperty('--mini-eye-x', `${miniEyeX}px`);
  experienceCharacter.style.setProperty('--mini-eye-y', `${miniEyeY}px`);
  const overFace = Math.hypot(x - centerX, y - centerY) <= radius * .9;
  experienceCharacter.classList.toggle('is-happy', overFace);
}
document.addEventListener('pointermove', (event) => {
  updateCharacters(event.clientX, event.clientY);
  updateExperienceCharacter(event.clientX, event.clientY);
});
document.addEventListener('pointerleave', () => characters.forEach((character) => {
  character.style.setProperty('--eye-x', '0px');
  character.style.setProperty('--eye-y', '0px');
  character.style.setProperty('--eye-whole-x', '0px');
  character.style.setProperty('--eye-whole-y', '0px');
  character.style.setProperty('--body-tilt', '0deg');
  character.classList.remove('toward-capsule');
}));
document.addEventListener('pointerleave', () => {
  if (!experienceCharacter) return;
  experienceCharacter.style.setProperty('--mini-eye-x', '0px');
  experienceCharacter.style.setProperty('--mini-eye-y', '0px');
  experienceCharacter.classList.remove('is-happy');
});
