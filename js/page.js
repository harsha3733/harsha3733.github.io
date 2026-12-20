// Statement reveal follows the cursor; the nav marks the section being read.
(function () {
  const statement = document.querySelector('.statement');
  statement.addEventListener('pointermove', (e) => {
    const box = statement.getBoundingClientRect();
    statement.style.setProperty('--x', `${e.clientX - box.left}px`);
    statement.style.setProperty('--y', `${e.clientY - box.top}px`);
  });

  const navLinks = new Map(
    [...document.querySelectorAll('.nav a')].map((a) => [a.getAttribute('href').slice(1), a])
  );
  const sections = [...document.querySelectorAll('main > section[id]')];
  // The current section is the last one whose top has passed a line just above the middle of the screen.
  // At the very bottom of the page it is the last section, which is too short to ever reach that line.
  function markCurrentSection() {
    const line = innerHeight * 0.45;
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const current = atBottom
      ? sections.at(-1)
      : sections.findLast((section) => section.getBoundingClientRect().top <= line) || sections[0];
    navLinks.forEach((a, id) => {
      if (id === current.id) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', markCurrentSection, { passive: true });
  addEventListener('resize', markCurrentSection);
  markCurrentSection();
})();
