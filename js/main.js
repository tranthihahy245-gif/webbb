(() => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');

  function closeNav() {
    if (!toggle || !nav) return;
    nav.dataset.open = 'false';
    toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.dataset.open === 'true';
      nav.dataset.open = isOpen ? 'false' : 'true';
      toggle.setAttribute('aria-expanded', String(!isOpen));
    });

    // Close menu after clicking a link
    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => closeNav());
    });

    // Close on ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeNav();
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const clickedInside = nav.contains(target) || toggle.contains(target);
      if (!clickedInside) closeNav();
    });
  }

  // Quiz logic
  const form = document.getElementById('quizForm');
  const result = document.getElementById('quizResult');
  const resetBtn = document.getElementById('quizReset');

  const categories = {
    tech: {
      name: 'Kỹ thuật / Công nghệ (STEM)',
      hint: 'Gợi ý: CNTT, Kỹ thuật, Data, Tự động hóa, Khoa học.\nBước tiếp theo: thử 1 khóa học ngắn + làm 1 mini project 7 ngày.'
    },
    business: {
      name: 'Kinh doanh / Quản trị',
      hint: 'Gợi ý: Marketing, Quản trị, Tài chính, Thương mại điện tử.\nBước tiếp theo: tham gia CLB + làm 1 dự án nhỏ (bán hàng/chiến dịch) để thử.'
    },
    creative: {
      name: 'Sáng tạo / Thiết kế / Truyền thông',
      hint: 'Gợi ý: Thiết kế, Nội dung, Truyền thông, UI/UX.\nBước tiếp theo: làm portfolio nhỏ (3 sản phẩm) và xin feedback.'
    },
    social: {
      name: 'Xã hội / Giáo dục / Dịch vụ cộng đồng',
      hint: 'Gợi ý: Sư phạm, Tâm lý, Xã hội học, Công tác xã hội.\nBước tiếp theo: tham gia hoạt động tình nguyện/mentor học sinh để trải nghiệm.'
    }
  };

  function scoreFromAnswers(a1, a2, a3) {
    const s = { tech: 0, business: 0, creative: 0, social: 0 };

    // Q1
    if (a1 === 'people') { s.social += 2; s.business += 1; }
    if (a1 === 'data') { s.tech += 2; s.business += 1; }
    if (a1 === 'things') { s.tech += 2; }
    if (a1 === 'ideas') { s.creative += 2; s.business += 1; }

    // Q2
    if (a2 === 'structured') { s.business += 2; s.tech += 1; }
    if (a2 === 'fast') { s.business += 2; s.tech += 1; }
    if (a2 === 'creative') { s.creative += 2; }
    if (a2 === 'impact') { s.social += 2; }

    // Q3
    if (a3 === 'analyze') { s.tech += 2; }
    if (a3 === 'design') { s.creative += 2; }
    if (a3 === 'communicate') { s.business += 2; s.social += 1; }
    if (a3 === 'build') { s.tech += 2; s.creative += 1; }

    return s;
  }

  function pickTopTwo(scores) {
    const entries = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const top1 = entries[0];
    const top2 = entries[1];
    return [top1[0], top2[0]];
  }

  function renderResult(key1, key2) {
    if (!result) return;

    const c1 = categories[key1];
    const c2 = categories[key2];

    result.innerHTML = `
      <div>
        <p>
          <span class="badge">Gợi ý #1</span><strong>${c1.name}</strong>
        </p>
        <p class="muted" style="white-space: pre-line;">${c1.hint}</p>
        <hr style="border: none; border-top: 1px solid rgba(255,255,255,.10); margin: 12px 0;" />
        <p>
          <span class="badge">Gợi ý #2</span><strong>${c2.name}</strong>
        </p>
        <p class="muted" style="white-space: pre-line;">${c2.hint}</p>
        <p class="muted" style="margin-top: 10px;">
          Lưu ý: Trắc nghiệm này chỉ là điểm bắt đầu. Quyết định tốt nhất thường đến từ trải nghiệm thật (CLB, dự án, part-time, nói chuyện với người trong nghề).
        </p>
      </div>
    `;
  }

  if (form && result) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const data = new FormData(form);
      const a1 = String(data.get('q1') || '');
      const a2 = String(data.get('q2') || '');
      const a3 = String(data.get('q3') || '');

      if (!a1 || !a2 || !a3) {
        result.innerHTML = '<p class="muted">Bạn hãy trả lời đủ 3 câu hỏi nhé.</p>';
        return;
      }

      const scores = scoreFromAnswers(a1, a2, a3);
      const [k1, k2] = pickTopTwo(scores);
      renderResult(k1, k2);
    });
  }

  if (resetBtn && result) {
    resetBtn.addEventListener('click', () => {
      result.innerHTML = '<p class="muted">Điền 3 câu hỏi để nhận gợi ý nhóm ngành phù hợp.</p>';
    });
  }
})();
