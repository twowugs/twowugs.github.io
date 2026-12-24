const bookmarkLinks = Array.from(
  document.querySelectorAll('.tagnav-bookmarks a[href^="#"]')
);
const sections = bookmarkLinks
  .map(link => ({
    bookmark: link.querySelector('.bookmark'),
    target: document.getElementById(link.hash.slice(1))
  }))
  .filter(section => section.bookmark && section.target);
const spacer = document.querySelector('.spacer');

function updateActiveBookmark() {
  if (!sections.length || !spacer) {
    return;
  }

  const isAtBottom =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 1;
  let activeSection = sections[0];

  if (isAtBottom) {
    activeSection = sections[sections.length - 1];
  } else {
    sections.forEach(section => {
      if (section.target.getBoundingClientRect().top <= 0) {
        activeSection = section;
      }
    });
  }

  sections.forEach(section => {
    section.bookmark.classList.toggle(
      'active',
      section === activeSection
    );
  });
  spacer.style.backgroundColor = window.getComputedStyle(
    activeSection.bookmark
  ).backgroundColor;
}

window.addEventListener('scroll', updateActiveBookmark, { passive: true });
window.addEventListener('hashchange', updateActiveBookmark);
window.addEventListener('resize', updateActiveBookmark);
updateActiveBookmark();
