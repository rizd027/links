/* Theme Management */
const themeToggle = document.getElementById('themeToggle');

const updateTheme = (isDark) => {
  if (isDark) {
    document.documentElement.classList.add('dark');
    localStorage.setItem('theme', 'dark');
  } else {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('theme', 'light');
  }
};

themeToggle.addEventListener('click', () => {
  const isDark = !document.documentElement.classList.contains('dark');
  updateTheme(isDark);
});

/* Intersection Observer for Scroll Animations */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animate-in');
    }
  });
}, observerOptions);

document.querySelectorAll('.link-button, .social-icon').forEach(el => {
  observer.observe(el);
});

/* Easter Egg: Avatar Party Mode */
let clickCount = 0;
const avatar = document.querySelector('.avatar');

avatar.addEventListener('click', () => {
  clickCount++;

  if (clickCount >= 5) {
    document.querySelectorAll('.bubble').forEach((bubble) => {
      bubble.style.animationDuration = '2s';
      bubble.style.opacity = '0.9';
    });

    setTimeout(() => {
      document.querySelectorAll('.bubble').forEach((bubble) => {
        bubble.style.animationDuration = '';
        bubble.style.opacity = '';
      });
      clickCount = 0;
    }, 3000);
  }
});
