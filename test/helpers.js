const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const read = (file) => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

// Load the real page and script, optionally with something already in localStorage.
async function loadApp(storedTasks) {
  const dom = new JSDOM(read('index.html'), { url: 'http://localhost/', runScripts: 'outside-only' });
  if (storedTasks !== undefined) dom.window.localStorage.setItem('tasks', storedTasks);
  dom.window.eval(read('script.js'));
  await new Promise((resolve) => dom.window.addEventListener('load', resolve));
  return dom.window;
}

module.exports = { loadApp };
