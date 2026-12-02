// ===== NAVIGATION =====
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + name).classList.add('active');
  document.querySelector(`[data-page="${name}"]`).classList.add('active');
  document.getElementById('pageTitle').textContent = {
    dashboard: 'Dashboard', books: 'Books', members: 'Members',
    issues: 'Issue / Return', fines: 'Fines', reports: 'Reports', settings: 'Settings'
  }[name] || name;
  renderPage(name);
  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    showPage(item.dataset.page);
  });
});

document.getElementById('menuToggle').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

function renderPage(name) {
  if (name === 'dashboard') renderDashboard();
  else if (name === 'books') renderBooks();
  else if (name === 'members') renderMembers();
  else if (name === 'issues') renderIssues();
  else if (name === 'fines') renderFines();
  else if (name === 'reports') renderReports();
}

// ===== DASHBOARD =====
function renderDashboard() {
  // Stats
  document.getElementById('totalBooks').textContent = books.reduce((s, b) => s + b.copies, 0);
  document.getElementById('totalMembers').textContent = members.length;
  document.getElementById('issuedBooks').textContent = issues.filter(i => i.status === 'issued' || i.status === 'overdue').length;
  document.getElementById('overdueBooks').textContent = issues.filter(i => i.status === 'overdue').length;

  // Recent Issues
  const tbody = document.getElementById('recentIssues');
  tbody.innerHTML = issues.slice(0, 5).map(i => `
    <tr>
      <td>${i.bookTitle}</td>
      <td>${i.memberName}</td>
      <td>${formatDate(i.issueDate)}</td>
      <td>${formatDate(i.dueDate)}</td>
      <td><span class="badge badge-${i.status}">${i.status.toUpperCase()}</span></td>
    </tr>
  `).join('');

  // Category bars
  const cats = {};
  books.forEach(b => cats[b.category] = (cats[b.category] || 0) + b.copies);
  const max = Math.max(...Object.values(cats));
  document.getElementById('categoryBars').innerHTML = Object.entries(cats).map(([cat, count]) => `
    <div class="category-bar">
      <div class="cb-header"><span>${cat}</span><span>${count}</span></div>
      <div class="cb-bar"><div class="cb-fill" style="width:${(count/max*100).toFixed(0)}%"></div></div>
    </div>
  `).join('');
}

// ===== BOOKS PAGE =====
let booksPage = 1;
const booksPerPage = 8;

function renderBooks(filter = '') {
  const search = (document.getElementById('bookSearch')?.value || filter).toLowerCase();
  const cat = document.getElementById('categoryFilter')?.value || '';
  let filtered = books.filter(b =>
    (b.title.toLowerCase().includes(search) || b.author.toLowerCase().includes(search) || b.isbn.includes(search)) &&
    (!cat || b.category === cat)
  );
  const total = Math.ceil(filtered.length / booksPerPage);
  if (booksPage > total) booksPage = 1;
  const slice = filtered.slice((booksPage - 1) * booksPerPage, booksPage * booksPerPage);

  document.getElementById('booksTable').innerHTML = slice.map(b => `
    <tr>
      <td>${b.isbn}</td>
      <td><strong>${b.title}</strong></td>
      <td>${b.author}</td>
      <td><span class="badge" style="background:#f0f4ff;color:var(--primary)">${b.category}</span></td>
      <td>${b.copies}</td>
      <td><span style="color:${b.available > 0 ? 'var(--success)' : 'var(--danger)'}; font-weight:600">${b.available}</span></td>
      <td>
        <div class="action-btns">
          <button class="icon-btn" onclick="editBook(${b.id})">✏️</button>
          <button class="icon-btn danger" onclick="deleteBook(${b.id})">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="7" style="text-align:center;padding:30px;color:var(--text-muted)">No books found</td></tr>';

  renderPagination('booksPagination', booksPage, total, p => { booksPage = p; renderBooks(); });
}

document.getElementById('bookSearch')?.addEventListener('input', () => renderBooks());
document.getElementById('categoryFilter')?.addEventListener('change', () => renderBooks());

function deleteBook(id) {
  if (!confirm('Delete this book?')) return;
  books = books.filter(b => b.id !== id);
  showToast('Book deleted', 'warning');
  renderBooks();
  renderDashboard();
}
function editBook(id) {
  showToast('Edit feature - coming soon!', 'warning');
}

// ===== MEMBERS PAGE =====
let membersPage = 1;
const membersPerPage = 8;

function renderMembers() {
  const search = (document.getElementById('memberSearch')?.value || '').toLowerCase();
  let filtered = members.filter(m =>
    m.name.toLowerCase().includes(search) || m.email.toLowerCase().includes(search) || m.memberId.toLowerCase().includes(search)
  );
  const total = Math.ceil(filtered.length / membersPerPage);
  if (membersPage > total) membersPage = 1;
  const slice = filtered.slice((membersPage - 1) * membersPerPage, membersPage * membersPerPage);

  document.getElementById('membersTable').innerHTML = slice.map(m => `
    <tr>
      <td><strong>${m.memberId}</strong></td>
      <td>${m.name}</td>
      <td>${m.email}</td>
      <td>${m.phone}</td>
      <td>${m.booksIssued}</td>
      <td><span style="color:${m.fineDue > 0 ? 'var(--danger)' : 'var(--success)'}; font-weight:600">₹${m.fineDue}</span></td>
      <td>
        <div class="action-btns">
          <button class="icon-btn danger" onclick="deleteMember(${m.id})">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('') || '<tr><td colspan="7" style="text-align:center;padding:30px;color:var(--text-muted)">No members found</td></tr>';

  renderPagination('membersPagination', membersPage, total, p => { membersPage = p; renderMembers(); });
}

document.getElementById('memberSearch')?.addEventListener('input', () => renderMembers());

function deleteMember(id) {
  if (!confirm('Remove this member?')) return;
  members = members.filter(m => m.id !== id);
  showToast('Member removed', 'warning');
  renderMembers();
}

// ===== ISSUES PAGE =====
function renderIssues() {
  const search = (document.getElementById('issueSearch')?.value || '').toLowerCase();
  const filter = document.getElementById('issueFilter')?.value || '';
  let filtered = issues.filter(i =>
    (i.bookTitle.toLowerCase().includes(search) || i.memberName.toLowerCase().includes(search) || i.issueId.toLowerCase().includes(search)) &&
    (!filter || i.status === filter)
  );

  document.getElementById('issuesTable').innerHTML = filtered.map(i => `
    <tr>
      <td><strong>${i.issueId}</strong></td>
      <td>${i.bookTitle}</td>
      <td>${i.memberName}</td>
      <td>${formatDate(i.issueDate)}</td>
      <td>${formatDate(i.dueDate)}</td>
      <td>${i.returnDate ? formatDate(i.returnDate) : '—'}</td>
      <td><span class="badge badge-${i.status}">${i.status.toUpperCase()}</span></td>
      <td>
        ${i.status !== 'returned' ? `<button class="btn btn-sm btn-success" onclick="quickReturn(${i.id})">Return</button>` : ''}
      </td>
    </tr>
  `).join('') || '<tr><td colspan="8" style="text-align:center;padding:30px;color:var(--text-muted)">No records found</td></tr>';
}

document.getElementById('issueSearch')?.addEventListener('input', () => renderIssues());
document.getElementById('issueFilter')?.addEventListener('change', () => renderIssues());

function quickReturn(id) {
  const issue = issues.find(i => i.id === id);
  if (!issue) return;
  const today = new Date().toISOString().split('T')[0];
  const due = new Date(issue.dueDate);
  const ret = new Date(today);
  const days = Math.max(0, Math.floor((ret - due) / 86400000));
  const fine = days * 5;
  if (days > 0) {
    if (!confirm(`Fine of ₹${fine} for ${days} days overdue. Process return?`)) return;
    issue.fine = fine;
    const mem = members.find(m => m.id === issue.memberId);
    if (mem) mem.fineDue += fine;
  }
  issue.returnDate = today;
  issue.status = 'returned';
  const book = books.find(b => b.id === issue.bookId);
  if (book) book.available++;
  const mem = members.find(m => m.id === issue.memberId);
  if (mem) mem.booksIssued = Math.max(0, mem.booksIssued - 1);
  showToast(`Book returned${fine > 0 ? ` | Fine: ₹${fine}` : ''}`, 'success');
  renderIssues();
}

// ===== FINES PAGE =====
function renderFines() {
  const fineIssues = issues.filter(i => i.fine > 0 || i.status === 'overdue');
  document.getElementById('finesTable').innerHTML = fineIssues.map(i => {
    const today = new Date();
    const due = new Date(i.dueDate);
    const days = i.status === 'overdue' ? Math.floor((today - due) / 86400000) : 0;
    const total = days > 0 ? days * 5 : i.fine;
    const paid = i.status === 'returned' && i.fine > 0;
    return `
      <tr>
        <td>${i.memberName}</td>
        <td>${i.bookTitle}</td>
        <td>${days > 0 ? days + ' days' : '—'}</td>
        <td><strong style="color:var(--danger)">₹${total}</strong></td>
        <td><span class="badge badge-${paid ? 'paid' : 'pending'}">${paid ? 'PAID' : 'PENDING'}</span></td>
        <td>${!paid ? `<button class="btn btn-sm btn-primary" onclick="payFine(${i.id})">Collect Fine</button>` : '✓ Collected'}</td>
      </tr>`;
  }).join('') || '<tr><td colspan="6" style="text-align:center;padding:30px;color:var(--text-muted)">No fines due</td></tr>';
}

function payFine(id) {
  const issue = issues.find(i => i.id === id);
  if (!issue) return;
  const today = new Date();
  const due = new Date(issue.dueDate);
  const days = Math.floor((today - due) / 86400000);
  const fine = days > 0 ? days * 5 : issue.fine;
  issue.fine = fine;
  const mem = members.find(m => m.id === issue.memberId);
  if (mem) mem.fineDue = Math.max(0, mem.fineDue - fine);
  showToast(`Fine of ₹${fine} collected from ${issue.memberName}`, 'success');
  renderFines();
}

// ===== REPORTS PAGE =====
function renderReports() {
  // Popular books
  const bkCount = {};
  issues.forEach(i => bkCount[i.bookTitle] = (bkCount[i.bookTitle] || 0) + 1);
  const sorted = Object.entries(bkCount).sort((a,b) => b[1]-a[1]).slice(0, 5);
  document.getElementById('popularBooks').innerHTML = sorted.map(([title, count], idx) => `
    <div class="popular-item">
      <div class="pop-rank">${idx+1}</div>
      <div class="pop-title">${title}</div>
      <div class="pop-count">${count} issues</div>
    </div>
  `).join('');

  // Trend chart
  const months = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];
  const counts = [18, 22, 28, 25, 31, 34];
  const maxVal = Math.max(...counts);
  document.getElementById('trendChart').innerHTML = months.map((m, i) => `
    <div class="bar-wrap">
      <div class="bar-val">${counts[i]}</div>
      <div class="bar-fill" style="height:${(counts[i]/maxVal*100).toFixed(0)}%"></div>
      <div class="bar-label">${m}</div>
    </div>
  `).join('');
}

// ===== MODALS =====
function openModal(id) {
  document.getElementById(id).classList.add('open');
  if (id === 'issueBookModal') populateIssueModal();
  if (id === 'returnBookModal') populateReturnModal();
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) overlay.classList.remove('open');
  });
});

function populateIssueModal() {
  const today = new Date().toISOString().split('T')[0];
  const due = new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0];
  document.getElementById('issueDate').value = today;
  document.getElementById('dueDate').value = due;

  document.getElementById('issueMember').innerHTML = members.map(m =>
    `<option value="${m.id}">${m.name} (${m.memberId})</option>`
  ).join('');

  const availBooks = books.filter(b => b.available > 0);
  document.getElementById('issueBook').innerHTML = availBooks.map(b =>
    `<option value="${b.id}">${b.title} — ${b.author}</option>`
  ).join('') || '<option disabled>No books available</option>';
}

function populateReturnModal() {
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('returnDate').value = today;

  const activeIssues = issues.filter(i => i.status !== 'returned');
  document.getElementById('returnIssue').innerHTML = activeIssues.map(i =>
    `<option value="${i.id}">${i.issueId}: ${i.bookTitle} — ${i.memberName}</option>`
  ).join('') || '<option disabled>No active issues</option>';
}

// ===== ADD BOOK =====
function addBook() {
  const title = document.getElementById('bookTitle').value.trim();
  const author = document.getElementById('bookAuthor').value.trim();
  if (!title || !author) { showToast('Please fill Title and Author', 'error'); return; }
  const newBook = {
    id: nextBookId++,
    isbn: document.getElementById('bookIsbn').value || `978-X-${Math.floor(Math.random()*9000000+1000000)}`,
    title, author,
    category: document.getElementById('bookCategory').value,
    publisher: document.getElementById('bookPublisher').value || 'Unknown',
    year: parseInt(document.getElementById('bookYear').value) || 2024,
    copies: parseInt(document.getElementById('bookCopies').value) || 1,
    available: parseInt(document.getElementById('bookCopies').value) || 1,
  };
  books.push(newBook);
  closeModal('addBookModal');
  // Clear form
  ['bookIsbn','bookTitle','bookAuthor','bookPublisher','bookYear'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('bookCopies').value = '1';
  showToast(`Book "${title}" added successfully!`, 'success');
  if (document.getElementById('page-books').classList.contains('active')) renderBooks();
  renderDashboard();
}

// ===== ADD MEMBER =====
function addMember() {
  const name = document.getElementById('memberName').value.trim();
  const email = document.getElementById('memberEmail').value.trim();
  if (!name || !email) { showToast('Please fill Name and Email', 'error'); return; }
  const newMember = {
    id: nextMemberId,
    memberId: `MEM${String(nextMemberId++).padStart(3,'0')}`,
    name, email,
    phone: document.getElementById('memberPhone').value || '',
    type: document.getElementById('memberType').value,
    address: document.getElementById('memberAddress').value || '',
    booksIssued: 0, fineDue: 0,
    joinDate: new Date().toISOString().split('T')[0],
  };
  members.push(newMember);
  closeModal('addMemberModal');
  ['memberName','memberEmail','memberPhone','memberAddress'].forEach(id => document.getElementById(id).value = '');
  showToast(`Member "${name}" registered!`, 'success');
  if (document.getElementById('page-members').classList.contains('active')) renderMembers();
}

// ===== ISSUE BOOK =====
function issueBook() {
  const memberId = parseInt(document.getElementById('issueMember').value);
  const bookId = parseInt(document.getElementById('issueBook').value);
  const member = members.find(m => m.id === memberId);
  const book = books.find(b => b.id === bookId);
  if (!member || !book) { showToast('Invalid selection', 'error'); return; }
  if (book.available <= 0) { showToast('Book not available!', 'error'); return; }
  if (member.booksIssued >= 5) { showToast('Member has reached max book limit!', 'error'); return; }

  const issue = {
    id: nextIssueId,
    issueId: `ISS${String(nextIssueId++).padStart(3,'0')}`,
    bookId, memberId,
    bookTitle: book.title,
    memberName: member.name,
    issueDate: document.getElementById('issueDate').value,
    dueDate: document.getElementById('dueDate').value,
    returnDate: null, status: 'issued', fine: 0,
  };
  issues.push(issue);
  book.available--;
  member.booksIssued++;
  closeModal('issueBookModal');
  showToast(`"${book.title}" issued to ${member.name}!`, 'success');
  if (document.getElementById('page-issues').classList.contains('active')) renderIssues();
  renderDashboard();
}

// ===== RETURN BOOK =====
function returnBook() {
  const issueId = parseInt(document.getElementById('returnIssue').value);
  const issue = issues.find(i => i.id === issueId);
  if (!issue) { showToast('Issue record not found', 'error'); return; }

  const retDate = document.getElementById('returnDate').value;
  const due = new Date(issue.dueDate);
  const ret = new Date(retDate);
  const days = Math.max(0, Math.floor((ret - due) / 86400000));
  const fine = days * 5;

  issue.returnDate = retDate;
  issue.status = 'returned';
  issue.fine = fine;

  const book = books.find(b => b.id === issue.bookId);
  if (book) book.available++;
  const member = members.find(m => m.id === issue.memberId);
  if (member) {
    member.booksIssued = Math.max(0, member.booksIssued - 1);
    if (fine > 0) member.fineDue += fine;
  }

  closeModal('returnBookModal');
  showToast(`Return processed${fine > 0 ? ` | Fine: ₹${fine}` : ''}`, 'success');
  if (document.getElementById('page-issues').classList.contains('active')) renderIssues();
  renderDashboard();
}

// ===== PAGINATION =====
function renderPagination(containerId, current, total, onChange) {
  const c = document.getElementById(containerId);
  if (!c || total <= 1) { if(c) c.innerHTML=''; return; }
  let html = '';
  for (let i = 1; i <= total; i++) {
    html += `<button class="page-btn${i===current?' active':''}" onclick="(${onChange.toString()})(${i})">${i}</button>`;
  }
  c.innerHTML = html;
}

// ===== TOAST =====
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ===== UTILITY =====
function formatDate(d) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
}

// ===== GLOBAL SEARCH =====
document.getElementById('globalSearch').addEventListener('input', function() {
  const q = this.value.toLowerCase();
  if (!q) return;
  // Redirect to books page and search there
  showPage('books');
  document.getElementById('bookSearch').value = q;
  renderBooks();
});

// ===== INIT =====
renderDashboard();
