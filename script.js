const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('is-open', !isOpen);
  document.body.classList.toggle('menu-open', !isOpen);
});

nav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuButton?.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px' });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
window.setTimeout(() => {
  document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
}, 1400);

const storyDialog = document.querySelector('#story-dialog');
const storyDialogContent = storyDialog?.querySelector('.story-dialog__content');
const storyDialogClose = storyDialog?.querySelector('.story-dialog__close');
let storyTrigger = null;

document.querySelectorAll('[data-story]').forEach((button) => {
  button.addEventListener('click', () => {
    const template = document.querySelector(`#story-template-${button.dataset.story}`);
    if (!storyDialog || !storyDialogContent || !template) return;

    storyTrigger = button;
    storyDialogContent.replaceChildren(template.content.cloneNode(true));
    storyDialog.showModal();
    document.body.classList.add('dialog-open');
    storyDialogClose?.focus();
  });
});

storyDialogClose?.addEventListener('click', () => storyDialog.close());

storyDialog?.addEventListener('click', (event) => {
  if (event.target === storyDialog) storyDialog.close();
});

storyDialog?.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  storyDialogContent?.replaceChildren();
  storyTrigger?.focus();
  storyTrigger = null;
});

const videoDialog = document.querySelector('#video-dialog');
const videoDialogClose = videoDialog?.querySelector('.video-dialog__close');
const videoPlayer = videoDialog?.querySelector('video');
let videoTrigger = null;

document.querySelectorAll('[data-video]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!videoDialog) return;
    videoTrigger = button;
    videoDialog.showModal();
    document.body.classList.add('dialog-open');
    videoDialogClose?.focus();
  });
});

videoDialogClose?.addEventListener('click', () => videoDialog.close());

videoDialog?.addEventListener('click', (event) => {
  if (event.target === videoDialog) videoDialog.close();
});

videoDialog?.addEventListener('close', () => {
  videoPlayer?.pause();
  if (videoPlayer) videoPlayer.currentTime = 0;
  document.body.classList.remove('dialog-open');
  videoTrigger?.focus();
  videoTrigger = null;
});

const form = document.querySelector('#application-form');
const status = document.querySelector('#form-status');

form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  const telegramWindow = window.open('https://t.me/dayahenglish', '_blank', 'noopener,noreferrer');

  const data = new FormData(form);
  const message = [
    'Привет, Диана! Хочу узнать о следующем языковом трипе.',
    '',
    `Имя: ${data.get('name')}`,
    `Telegram: ${data.get('telegram')}`,
    `Город: ${data.get('city')}`,
    `Возраст: ${data.get('age')}`,
    `Уровень английского: ${data.get('level')}`,
    `Желаемое направление: ${data.get('direction')}`,
    '',
    'Понимаю, что заявка не является бронированием или оплатой.'
  ].join('\n');

  try {
    await navigator.clipboard.writeText(message);
    status.textContent = 'Заявка скопирована. Вставьте её в открывшийся чат и нажмите «Отправить».';
  } catch {
    status.textContent = 'Открылся чат со мной. Скопируйте данные из формы и отправьте их сообщением.';
  }

  if (!telegramWindow) {
    status.textContent += ' Если чат не открылся, нажмите ссылку @dayahenglish внизу страницы.';
  }
});

document.querySelector('#year').textContent = new Date().getFullYear();
