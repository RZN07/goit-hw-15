// bookmarks.js — Task 1
const input = document.getElementById('bookmarkInput');
const addBtn = document.getElementById('addBookmarkBtn');
const list = document.getElementById('bookmarkList');

const STORAGE_KEY = 'bookmarks';

function getBookmarks() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

function saveBookmarks(bookmarks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
}

function renderBookmarks() {
  const bookmarks = getBookmarks();
  list.innerHTML = '';

  bookmarks.forEach((url, index) => {
    const li = document.createElement('li');

    const a = document.createElement('a');
    a.href = url;
    a.target = '_blank';
    a.textContent = url;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'X';
    deleteBtn.classList.add('delete');
    deleteBtn.addEventListener('click', () => {
      const updated = getBookmarks();
      updated.splice(index, 1);
      saveBookmarks(updated);
      renderBookmarks();
    });

    li.appendChild(a);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

addBtn.addEventListener('click', () => {
  const url = input.value.trim();
  if (!url) return;

  const bookmarks = getBookmarks();
  bookmarks.push(url);
  saveBookmarks(bookmarks);
  renderBookmarks();
  input.value = '';
});

// Load on start
renderBookmarks();
