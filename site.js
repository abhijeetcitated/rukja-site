const tablist = document.querySelector('.feature-options');
const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
const panel = document.getElementById('feature-preview');
const screen = document.getElementById('feature-image');

function activate(tab) {
  for (const choice of tabs) {
    const active = choice === tab;
    choice.setAttribute('aria-selected', String(active));
    choice.tabIndex = active ? 0 : -1;
  }
  panel.setAttribute('aria-labelledby', tab.id);
  const source = panel.querySelector('source');
  if (source) source.srcset = `assets/phone-${tab.dataset.screen}.avif`;
  screen.src = `assets/phone-${tab.dataset.screen}.webp`;
  screen.alt = tab.dataset.alt;
}

for (const tab of tabs) tab.addEventListener('click', () => activate(tab));

tablist.addEventListener('keydown', (event) => {
  const index = tabs.indexOf(event.target);
  if (index < 0) return;
  const candidates = {
    ArrowUp: (index + tabs.length - 1) % tabs.length,
    ArrowDown: (index + 1) % tabs.length,
    Home: 0,
    End: tabs.length - 1,
  };
  const nextIndex = candidates[event.key];
  if (nextIndex === undefined) return;
  event.preventDefault();
  const next = tabs[nextIndex];
  activate(next);
  next.focus();
});
