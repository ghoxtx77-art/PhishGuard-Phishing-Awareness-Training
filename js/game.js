// ============================================
// PHISHGUARD — GAME ENGINE
// ============================================

const PHISHGUARD = {
  MAX_XP: 500,
  MODULES: 4,

  getProgress() {
    return JSON.parse(localStorage.getItem('phishguard_progress') || '{}');
  },

  saveProgress(data) {
    localStorage.setItem('phishguard_progress', JSON.stringify(data));
  },

  getXP() {
    return parseInt(localStorage.getItem('phishguard_xp') || '0');
  },

  addXP(amount) {
    const current = this.getXP();
    const newXP = Math.min(current + amount, this.MAX_XP);
    localStorage.setItem('phishguard_xp', newXP.toString());
    this.updateXPDisplay();
    this.showXPPopup(amount);
    return newXP;
  },

  updateXPDisplay() {
    const el = document.getElementById('xp-display');
    if (el) {
      const xp = this.getXP();
      el.textContent = xp;
      el.style.animation = 'none';
      setTimeout(() => el.style.animation = '', 10);
    }
  },

  showXPPopup(amount) {
    const popup = document.createElement('div');
    popup.textContent = `+${amount} XP`;
    popup.style.cssText = `
      position: fixed; top: 80px; right: 2rem;
      background: rgba(57,255,20,0.15);
      border: 1px solid #39ff14;
      color: #39ff14;
      font-family: 'Orbitron', sans-serif;
      font-size: 1.2rem;
      padding: 0.5rem 1.5rem;
      z-index: 9999;
      animation: xp-float 1.5s forwards;
      pointer-events: none;
    `;
    document.body.appendChild(popup);
    setTimeout(() => popup.remove(), 1500);

    const style = document.createElement('style');
    style.textContent = `@keyframes xp-float {
      0% { transform: translateY(0); opacity: 1; }
      100% { transform: translateY(-60px); opacity: 0; }
    }`;
    document.head.appendChild(style);
  },

  completeModule(moduleNum) {
    const progress = this.getProgress();
    if (!progress['module' + moduleNum]) {
      progress['module' + moduleNum] = true;
      this.saveProgress(progress);
      this.addXP(100);
      this.checkBadges(progress);
    }
  },

  checkBadges(progress) {
    const badges = JSON.parse(localStorage.getItem('phishguard_badges') || '[]');
    if (progress.module1 && !badges.includes('phish_spotter')) {
      badges.push('phish_spotter');
      this.showBadgeUnlock('🔍', 'Phish Spotter');
    }
    if (progress.module2 && !badges.includes('url_detective')) {
      badges.push('url_detective');
      this.showBadgeUnlock('🌐', 'URL Detective');
    }
    if (progress.module3 && !badges.includes('mind_shield')) {
      badges.push('mind_shield');
      this.showBadgeUnlock('🧠', 'Mind Shield');
    }
    if (progress.module4 && !badges.includes('cyber_guardian')) {
      badges.push('cyber_guardian');
      this.showBadgeUnlock('🛡️', 'Cyber Guardian');
    }
    if (progress.module1 && progress.module2 && progress.module3 && progress.module4 && !badges.includes('elite')) {
      badges.push('elite');
      this.showBadgeUnlock('🏆', 'PhishGuard Elite');
    }
    localStorage.setItem('phishguard_badges', JSON.stringify(badges));
  },

  showBadgeUnlock(icon, name) {
    const popup = document.createElement('div');
    popup.innerHTML = `<span style="font-size:2rem">${icon}</span><div><div style="font-size:0.7rem;letter-spacing:2px;color:#5a8aaa">BADGE UNLOCKED</div><div style="font-size:0.9rem;color:#00d4ff">${name}</div></div>`;
    popup.style.cssText = `
      position: fixed; bottom: 2rem; right: 2rem;
      background: #0a1520;
      border: 1px solid #00d4ff;
      box-shadow: 0 0 30px rgba(0,212,255,0.2);
      padding: 1rem 1.5rem;
      display: flex; gap: 1rem; align-items: center;
      z-index: 9999;
      font-family: 'Orbitron', sans-serif;
      animation: badge-slide 0.4s ease;
    `;
    document.body.appendChild(popup);
    const s = document.createElement('style');
    s.textContent = `@keyframes badge-slide {
      from { transform: translateX(120%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }`;
    document.head.appendChild(s);
    setTimeout(() => popup.remove(), 3500);
  },

  getBadges() {
    return JSON.parse(localStorage.getItem('phishguard_badges') || '[]');
  },

  getCompletedModules() {
    const p = this.getProgress();
    return Object.values(p).filter(Boolean).length;
  },

  getProgressPercent() {
    return (this.getCompletedModules() / this.MODULES) * 100;
  },

  reset() {
    localStorage.removeItem('phishguard_progress');
    localStorage.removeItem('phishguard_xp');
    localStorage.removeItem('phishguard_badges');
  }
};

// Init on every page
document.addEventListener('DOMContentLoaded', () => {
  PHISHGUARD.updateXPDisplay();

  // Progress bar
  const fill = document.querySelector('.progress-bar-fill');
  if (fill) {
    fill.style.width = PHISHGUARD.getProgressPercent() + '%';
  }
});

// Quiz engine
function initQuiz(containerId, questions) {
  const container = document.getElementById(containerId);
  if (!container) return;

  let score = 0;
  let answered = 0;

  questions.forEach((q, qi) => {
    const qDiv = document.createElement('div');
    qDiv.className = 'quiz-q';
    qDiv.innerHTML = `<p><strong style="color:var(--accent2);font-family:var(--font-mono)">Q${qi+1}.</strong> ${q.question}</p>`;

    const opts = document.createElement('div');
    opts.className = 'quiz-options';

    q.options.forEach((opt, oi) => {
      const btn = document.createElement('button');
      btn.className = 'quiz-opt';
      btn.textContent = opt;
      btn.onclick = function() {
        opts.querySelectorAll('.quiz-opt').forEach(b => b.disabled = true);
        const fb = qDiv.querySelector('.quiz-feedback');
        if (oi === q.correct) {
          btn.classList.add('correct');
          fb.textContent = '✓ ' + q.explanation;
          fb.classList.add('show', 'right');
          score++;
          PHISHGUARD.addXP(5);
        } else {
          btn.classList.add('wrong');
          opts.querySelectorAll('.quiz-opt')[q.correct].classList.add('correct');
          fb.textContent = '✗ ' + q.explanation;
          fb.classList.add('show', 'wrong');
        }
        answered++;
        if (answered === questions.length) {
          const scoreEl = document.getElementById(containerId + '-score');
          if (scoreEl) {
            scoreEl.textContent = `Quiz Complete: ${score}/${questions.length} correct`;
            scoreEl.classList.add('show');
          }
        }
      };
      opts.appendChild(btn);
    });

    const fb = document.createElement('div');
    fb.className = 'quiz-feedback';

    qDiv.appendChild(opts);
    qDiv.appendChild(fb);
    container.appendChild(qDiv);
  });
}
