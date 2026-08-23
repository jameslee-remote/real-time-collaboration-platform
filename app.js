const toast = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

const documents = {
  vision: { title: 'Product vision', collection: 'Product launch', favorite: true, shared: true },
  research: { title: 'Customer research', collection: 'Product launch', favorite: false, shared: true },
  retro: { title: 'Q3 retro notes', collection: 'Team rituals', favorite: false, shared: true },
  brief: { title: 'Launch brief', collection: 'Product launch', favorite: true, shared: false }
};

function bindDocumentItem(item) {
  item.addEventListener('click', () => {
    document.querySelector('.doc-item.selected')?.classList.remove('selected');
    item.classList.add('selected');
    const doc = documents[item.dataset.doc];
    document.getElementById('documentTitle').textContent = doc.title;
    document.getElementById('breadcrumbCollection').textContent = doc.collection;
    document.getElementById('breadcrumbTitle').textContent = doc.title;
  });
}

function filterDocuments(predicate, label, notify = true) {
  const items = [...document.querySelectorAll('.doc-item')];
  const visibleItems = items.filter((item) => predicate(documents[item.dataset.doc]));
  items.forEach((item) => { item.hidden = !visibleItems.includes(item); });
  const docList = document.getElementById('docList');
  let emptyState = docList.querySelector('.empty-docs');
  if (visibleItems.length === 0 && !emptyState) {
    emptyState = document.createElement('div');
    emptyState.className = 'empty-docs';
    emptyState.textContent = 'No documents here yet';
    docList.appendChild(emptyState);
  } else if (visibleItems.length > 0 && emptyState) {
    emptyState.remove();
  }
  if (visibleItems.length > 0 && !visibleItems.some((item) => item.classList.contains('selected'))) {
    visibleItems[0].click();
  }
  if (notify) {
    showToast(`${label}: ${visibleItems.length} document${visibleItems.length === 1 ? '' : 's'}`);
  }
}

document.querySelectorAll('.doc-item').forEach(bindDocumentItem);

document.querySelectorAll('[data-command]').forEach((button) => {
  button.addEventListener('mousedown', (event) => event.preventDefault());
  button.addEventListener('click', () => {
    document.execCommand(button.dataset.command, false, button.dataset.value || null);
    document.getElementById('document').focus();
  });
});

const sharePopover = document.getElementById('sharePopover');
const notificationPopover = document.getElementById('notificationPopover');
document.getElementById('shareButton').addEventListener('click', () => {
  notificationPopover.classList.add('hidden');
  sharePopover.classList.toggle('hidden');
});
document.getElementById('closeShare').addEventListener('click', () => sharePopover.classList.add('hidden'));
document.getElementById('copyLink').addEventListener('click', async () => {
  const link = document.getElementById('shareLink');
  try {
    await navigator.clipboard.writeText(link.value);
  } catch {
    link.select();
  }
  showToast('Share link copied');
});
document.getElementById('newDocButton').addEventListener('click', () => {
  const id = `new-${Date.now()}`;
  const title = 'Untitled document';
  documents[id] = { title, collection: 'Product launch', favorite: false, shared: false };
  const item = document.createElement('button');
  item.className = 'doc-item';
  item.dataset.doc = id;
  item.innerHTML = '<span class="doc-emoji">▤</span><span><strong>Untitled document</strong><small>Edited just now</small></span>';
  document.getElementById('docList').prepend(item);
  bindDocumentItem(item);
  item.click();
});
document.getElementById('restoreButton').addEventListener('click', () => showToast('Current version restored'));
document.querySelectorAll('.comment-thread').forEach(bindCommentThread);
document.getElementById('addComment').addEventListener('click', () => openCommentComposer());
document.getElementById('commentSelection').addEventListener('click', () => openCommentComposer());

document.querySelectorAll('.panel-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelector('.panel-tab.active').classList.remove('active');
    tab.classList.add('active');
    document.getElementById('commentsPanel').classList.toggle('hidden', tab.dataset.panel !== 'comments');
    document.getElementById('historyPanel').classList.toggle('hidden', tab.dataset.panel !== 'history');
  });
});

const searchOverlay = document.getElementById('searchOverlay');
document.getElementById('searchButton').addEventListener('click', () => {
  searchOverlay.classList.remove('hidden');
  document.getElementById('searchInput').focus();
});
document.getElementById('closeSearch').addEventListener('click', () => searchOverlay.classList.add('hidden'));
searchOverlay.addEventListener('click', (event) => { if (event.target === searchOverlay) searchOverlay.classList.add('hidden'); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') searchOverlay.classList.add('hidden'); });

document.querySelectorAll('.nav-item').forEach((item) => {
  item.addEventListener('click', () => {
    document.querySelector('.nav-item.active')?.classList.remove('active');
    item.classList.add('active');
    document.querySelectorAll('.collection-item.active').forEach((collection) => collection.classList.remove('active'));
    const label = item.textContent.replace(/\d/g, '').trim();
    if (label.includes('Favorites')) {
      filterDocuments((doc) => doc.favorite, 'Favorites');
    } else if (label.includes('Shared with me')) {
      filterDocuments((doc) => doc.shared, 'Shared with me');
    } else {
      filterDocuments(() => true, 'My documents', false);
    }
  });
});

document.querySelector('.icon-button[aria-label="Notifications"]').addEventListener('click', () => {
  sharePopover.classList.add('hidden');
  notificationPopover.classList.toggle('hidden');
});
document.getElementById('markNotificationsRead').addEventListener('click', () => {
  document.querySelectorAll('.notification-item').forEach((item) => item.classList.add('read'));
  document.querySelector('.notification-dot').style.display = 'none';
  showToast('Notifications marked as read');
});
document.addEventListener('click', (event) => {
  if (!event.target.closest('#sharePopover, #shareButton') && !sharePopover.classList.contains('hidden')) {
    sharePopover.classList.add('hidden');
  }
  if (!event.target.closest('#notificationPopover, [aria-label="Notifications"]') && !notificationPopover.classList.contains('hidden')) {
    notificationPopover.classList.add('hidden');
  }
});
document.querySelector('.workspace-switcher').addEventListener('click', () => showToast('Workspace menu opened'));
document.querySelectorAll('.collection-item').forEach((item) => {
  item.addEventListener('click', () => {
    const collection = item.textContent.replace('···', '').trim();
    document.querySelector('.collection-item.active')?.classList.remove('active');
    item.classList.add('active');
    document.querySelector('.nav-item.active')?.classList.remove('active');
    filterDocuments((doc) => doc.collection === collection, collection, false);
    document.getElementById('breadcrumbCollection').textContent = collection;
  });
});
document.querySelector('.subtle-button').addEventListener('click', () => {
  const collection = document.createElement('button');
  collection.className = 'collection-item';
  collection.innerHTML = '<span class="collection-color blue"></span> New collection <span class="collection-more">···</span>';
  document.querySelector('.sidebar-section').appendChild(collection);
  collection.addEventListener('click', () => {
    document.querySelector('.collection-item.active')?.classList.remove('active');
    collection.classList.add('active');
    document.querySelector('.nav-item.active')?.classList.remove('active');
    filterDocuments((doc) => doc.collection === 'New collection', 'New collection');
  });
  collection.click();
});
document.querySelectorAll('.sidebar-footer button').forEach((button) => {
  button.addEventListener('click', () => showToast(`${button.textContent.trim()} opened`));
});
document.querySelector('.filter-button').addEventListener('click', () => showToast('Showing all open comment threads'));
document.querySelectorAll('.more-button').forEach((button) => {
  button.addEventListener('click', () => showToast('Comment actions opened'));
});
document.querySelectorAll('.comment-actions button:not(.resolve-button)').forEach((button) => {
  button.addEventListener('click', () => openReplyComposer(button.closest('.comment-thread')));
});
document.querySelector('.history-header button').addEventListener('click', () => showToast('Showing all document versions'));

function bindCommentThread(thread) {
  thread.querySelector('.resolve-button')?.addEventListener('click', () => {
    thread.remove();
    const count = document.querySelectorAll('.comment-thread').length;
    document.querySelector('.panel-tab[data-panel="comments"] span').textContent = count;
    showToast('Comment marked as resolved');
  });
  thread.querySelector('.comment-actions button:not(.resolve-button)')?.addEventListener('click', () => openReplyComposer(thread));
}

function openCommentComposer() {
  if (document.querySelector('.comment-composer')) {
    document.querySelector('.comment-input').focus();
    return;
  }
  const composer = document.createElement('div');
  composer.className = 'comment-composer';
  composer.innerHTML = '<textarea class="comment-input" rows="3" placeholder="Add a comment about this document..."></textarea><div><button class="cancel-comment" type="button">Cancel</button><button class="send-comment" type="button">Post comment</button></div>';
  document.getElementById('commentsPanel').insertBefore(composer, document.getElementById('addComment'));
  composer.querySelector('.comment-input').focus();
  composer.querySelector('.cancel-comment').addEventListener('click', () => composer.remove());
  composer.querySelector('.send-comment').addEventListener('click', () => {
    const input = composer.querySelector('.comment-input');
    const comment = input.value.trim();
    if (!comment) {
      input.focus();
      return;
    }
    const thread = document.createElement('div');
    thread.className = 'comment-thread';
    thread.innerHTML = `<div class="comment-head"><div class="avatar avatar-me small">MC</div><div><strong>Maya Chen</strong><small>Just now</small></div><button class="more-button">···</button></div><p>${comment.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character]))}</p><div class="comment-actions"><button class="resolve-button">✓ Resolve</button><button>↩ Reply</button></div>`;
    document.getElementById('commentsPanel').insertBefore(thread, composer);
    bindCommentThread(thread);
    composer.remove();
    const count = document.querySelectorAll('.comment-thread').length;
    document.querySelector('.panel-tab[data-panel="comments"] span').textContent = count;
    showToast('Comment added to the document');
  });
}

function openReplyComposer(thread) {
  if (thread.querySelector('.reply-composer')) {
    thread.querySelector('.reply-input').focus();
    return;
  }
  const composer = document.createElement('div');
  composer.className = 'reply-composer';
  composer.innerHTML = '<textarea class="reply-input" rows="2" placeholder="Write a reply..."></textarea><div><button class="cancel-reply" type="button">Cancel</button><button class="send-reply" type="button">Send reply</button></div>';
  thread.appendChild(composer);
  composer.querySelector('.reply-input').focus();
  composer.querySelector('.cancel-reply').addEventListener('click', () => composer.remove());
  composer.querySelector('.send-reply').addEventListener('click', () => {
    const input = composer.querySelector('.reply-input');
    const reply = input.value.trim();
    if (!reply) {
      input.focus();
      return;
    }
    const replyElement = document.createElement('p');
    replyElement.className = 'comment-reply';
    replyElement.textContent = `Maya Chen: ${reply}`;
    thread.insertBefore(replyElement, composer);
    composer.remove();
    showToast('Reply added to the thread');
  });
}
