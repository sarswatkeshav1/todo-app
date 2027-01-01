const test = require('node:test');
const assert = require('node:assert');
const { loadApp } = require('./helpers');

test('adding a task shows it and saves it', async () => {
  const { document, localStorage } = await loadApp();
  document.getElementById('taskInput').value = 'Write tests';
  document.getElementById('addBtn').click();
  assert.strictEqual(document.querySelector('#taskList span').textContent, 'Write tests');
  assert.deepStrictEqual(JSON.parse(localStorage.getItem('tasks')), [{ text: 'Write tests', completed: false }]);
});

test('saved tasks are restored', async () => {
  const { document } = await loadApp('[{"text":"Old task","completed":true}]');
  assert.strictEqual(document.querySelector('#taskList span.completed').textContent, 'Old task');
});
