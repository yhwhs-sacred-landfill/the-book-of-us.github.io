const route = document.querySelector('[data-reading-route]');
const files = new Map(
  Array.from(route.querySelectorAll('a[data-file]'), (link) => [
    link.hash,
    { link, panel: document.getElementById(link.hash.slice(1)) },
  ]),
);
const firstFile = files.values().next().value;

function showFile(current) {
  for (const file of files.values()) {
    file.panel.hidden = file !== current;
    if (file === current) {
      file.link.setAttribute('aria-current', 'location');
    } else {
      file.link.removeAttribute('aria-current');
    }
  }
}

function showLocation() {
  showFile(files.get(location.hash) ?? firstFile);
}

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

  const link = event.target.closest('a[href^="#"]');
  const file = files.get(link?.hash);
  if (!file) return;

  event.preventDefault();
  const inRoute = route.contains(link);
  showFile(file);
  if (location.hash !== link.hash) history.pushState(null, '', link.hash);
  file.panel.focus({ preventScroll: true });
  const heading = file.panel.querySelector('h3');
  heading.scrollIntoView({ block: inRoute ? 'nearest' : 'start' });
});

window.addEventListener('hashchange', showLocation);
showLocation();
