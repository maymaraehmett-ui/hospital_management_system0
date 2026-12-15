const $ = (id) => document.getElementById(id);
const STORAGE = {
  users: 'carepointUsers',
  patients: 'carepointPatients',
  appointments: 'carepointAppointments',
  doctors: 'carepointDoctors',
  departments: 'carepointDepartments',
  invoices: 'carepointInvoices',
  notifications: 'carepointNotifications'
};
const photo = (id, width = 400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;
const day = (offset = 0) => {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
};
const seeds = {
  patients: [
    { id: 'PT-1001', name: 'Amina Hassan', age: 28, gender: 'Female', phone: '+252 61 000 0001', email: 'amina.hassan@example.com', condition: 'Cardiology', joined: day(-9) },
    { id: 'PT-1002', name: 'Mohamed Ali', age: 45, gender: 'Male', phone: '+252 61 000 0002', email: 'mohamed.ali@example.com', condition: 'General medicine', joined: day(-7) },
    { id: 'PT-1003', name: 'Fadumo Yusuf', age: 34, gender: 'Female', phone: '+252 61 000 0003', email: 'fadumo.yusuf@example.com', condition: 'Pediatrics', joined: day(-5) },
    { id: 'PT-1004', name: 'Abdi Noor', age: 52, gender: 'Male', phone: '+252 61 000 0004', email: 'abdi.noor@example.com', condition: 'Neurology', joined: day(-3) },
    { id: 'PT-1005', name: 'Hodan Omar', age: 31, gender: 'Female', phone: '+252 61 000 0005', email: 'hodan.omar@example.com', condition: 'General medicine', joined: day(-1) }
  ],
  doctors: [
    { id: 'DR-101', name: 'Dr. Ahmed Hassan', specialty: 'Cardiology', department: 'Cardiology', status: 'Available', experience: 12, image: photo('photo-1612349317150-e413f6a5b16d') },
    { id: 'DR-102', name: 'Dr. Hani Yusuf', specialty: 'General Medicine', department: 'General Medicine', status: 'Available', experience: 9, image: photo('photo-1622253692010-333f2da6031d') },
    { id: 'DR-103', name: 'Dr. Sahra Osman', specialty: 'Pediatrics', department: 'Pediatrics', status: 'On leave', experience: 8, image: photo('photo-1559839734-2b71ea197ec2') },
    { id: 'DR-104', name: 'Dr. Osman Ali', specialty: 'Neurology', department: 'Neurology', status: 'Available', experience: 15, image: photo('photo-1582750433449-648ed127bb54') }
  ],
  departments: [
    { id: 'DEP-01', name: 'Cardiology', description: 'Heart health, diagnosis, and cardiovascular care.', icon: '♡' },
    { id: 'DEP-02', name: 'General Medicine', description: 'Everyday health, prevention, and primary care.', icon: '✚' },
    { id: 'DEP-03', name: 'Pediatrics', description: 'Dedicated, compassionate care for children.', icon: '⌂' },
    { id: 'DEP-04', name: 'Neurology', description: 'Expert care for the brain and nervous system.', icon: '◉' }
  ],
  appointments: [
    { id: 'APT-2001', patientId: 'PT-1001', doctorId: 'DR-101', date: day(0), time: '09:30', reason: 'Follow-up consultation', status: 'Confirmed' },
    { id: 'APT-2002', patientId: 'PT-1002', doctorId: 'DR-102', date: day(0), time: '11:00', reason: 'General check-up', status: 'Pending' },
    { id: 'APT-2003', patientId: 'PT-1003', doctorId: 'DR-103', date: day(1), time: '14:00', reason: 'Routine visit', status: 'Confirmed' },
    { id: 'APT-2004', patientId: 'PT-1004', doctorId: 'DR-104', date: day(-1), time: '10:15', reason: 'Consultation', status: 'Completed' },
    { id: 'APT-2005', patientId: 'PT-1005', doctorId: 'DR-102', date: day(2), time: '08:45', reason: 'Annual health review', status: 'Confirmed' },
    { id: 'APT-2006', patientId: 'PT-1001', doctorId: 'DR-101', date: day(3), time: '13:30', reason: 'Cardiology review', status: 'Pending' }
  ],
  invoices: [
    { id: 'INV-3001', patientId: 'PT-1001', description: 'Cardiology consultation', amount: 85, date: day(-2), status: 'Paid' },
    { id: 'INV-3002', patientId: 'PT-1002', description: 'General health assessment', amount: 120, date: day(-1), status: 'Pending' },
    { id: 'INV-3003', patientId: 'PT-1003', description: 'Pediatric consultation', amount: 65, date: day(0), status: 'Pending' },
    { id: 'INV-3004', patientId: 'PT-1004', description: 'Neurology consultation', amount: 150, date: day(-4), status: 'Paid' }
  ]
};

function toast(message) {
  const element = $('toast');
  element.textContent = message;
  element.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => element.classList.remove('show'), 2800);
}
function load(key, fallback) {
  const stored = localStorage.getItem(key);
  if (!stored) return structuredClone(fallback);
  try {
    const value = JSON.parse(stored);
    if (!Array.isArray(value)) throw new Error('Stored data is not a list.');
    return value;
  } catch (error) {
    console.error(`Unable to read ${key} from local storage.`, error);
    toast('Some saved demo data could not be read. Fresh sample data is being shown.');
    return structuredClone(fallback);
  }
}
function save(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function escapeHtml(value = '') {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}
function initials(name = '') {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0] || '').join('').toUpperCase();
}
function idFor(list, prefix) {
  const highest = list.reduce((max, item) => Math.max(max, Number((item.id || '').split('-').pop()) || 0), 0);
  return `${prefix}-${highest + 1}`;
}
function prettyDate(value) {
  if (!value) return '—';
  return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}
function displayTime(value) {
  if (!value) return '—';
  const [hours, minutes] = value.split(':').map(Number);
  return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
}
function personFor(id) { return patients.find((person) => person.id === id); }
function doctorFor(id) { return doctors.find((doctor) => doctor.id === id); }
function patientName(id) { return personFor(id)?.name || 'Patient record unavailable'; }
function doctorName(id) { return doctorFor(id)?.name || 'Doctor record unavailable'; }
function statusPill(value) {
  const type = value.toLowerCase().replace(/\s+/g, '-');
  return `<span class="status status-${escapeHtml(type)}"><span></span>${escapeHtml(value)}</span>`;
}
function pageHeading(title, subtitle, action = '') {
  return `<div class="page-heading"><div><span class="eyebrow">${escapeHtml(title === 'Dashboard' ? 'YOUR HOSPITAL AT A GLANCE' : 'CAREPOINT WORKSPACE')}</span><h1>${escapeHtml(title)}</h1><p>${escapeHtml(subtitle)}</p></div>${action}</div>`;
}
function table(headers, rows, emptyMessage = 'Nothing to show yet.') {
  return `<div class="table-wrap"><table><thead><tr>${headers.map((header) => `<th>${header}</th>`).join('')}</tr></thead><tbody>${rows.length ? rows.join('') : `<tr><td class="empty-cell" colspan="${headers.length}">${escapeHtml(emptyMessage)}</td></tr>`}</tbody></table></div>`;
}
function rowSearch(text) { return `data-search="${escapeHtml(text.toLowerCase())}"`; }
function actionButton(action, id, label, icon, extra = '') {
  return `<button type="button" class="icon-button ${extra}" data-action="${action}" data-id="${escapeHtml(id)}" aria-label="${escapeHtml(label)}" title="${escapeHtml(label)}">${icon}</button>`;
}
function patientRow(patient) {
  return `<tr ${rowSearch(Object.values(patient).join(' '))}><td><div class="person-cell"><span class="table-avatar">${escapeHtml(initials(patient.name))}</span><span><strong>${escapeHtml(patient.name)}</strong><small>${escapeHtml(patient.email)}</small></span></div></td><td class="id-cell">${escapeHtml(patient.id)}</td><td>${escapeHtml(patient.age)}</td><td>${escapeHtml(patient.condition)}</td><td>${escapeHtml(patient.phone)}</td><td>${statusPill('Active')}</td><td class="actions-cell">${actionButton('view-patient', patient.id, 'View patient', '↗')}${actionButton('edit-patient', patient.id, 'Edit patient', '✎')}${actionButton('delete-patient', patient.id, 'Delete patient', '×', 'danger-icon')}</td></tr>`;
}
function appointmentRow(appointment) {
  const actions = appointment.status === 'Cancelled' ? '' : `${actionButton('edit-appointment', appointment.id, 'Edit appointment', '✎')}${actionButton('cancel-appointment', appointment.id, 'Cancel appointment', '×', 'danger-icon')}`;
  return `<tr ${rowSearch(`${patientName(appointment.patientId)} ${doctorName(appointment.doctorId)} ${appointment.reason} ${appointment.status} ${appointment.date}`)}><td><div class="person-cell"><span class="table-avatar">${escapeHtml(initials(patientName(appointment.patientId)))}</span><span><strong>${escapeHtml(patientName(appointment.patientId))}</strong><small>${escapeHtml(appointment.reason)}</small></span></div></td><td>${escapeHtml(doctorName(appointment.doctorId))}</td><td>${prettyDate(appointment.date)}</td><td>${displayTime(appointment.time)}</td><td>${statusPill(appointment.status)}</td><td class="actions-cell">${actions}</td></tr>`;
}
function invoiceRow(invoice) {
  return `<tr ${rowSearch(`${invoice.id} ${patientName(invoice.patientId)} ${invoice.description} ${invoice.status}`)}><td class="id-cell">${escapeHtml(invoice.id)}</td><td><strong>${escapeHtml(patientName(invoice.patientId))}</strong><small class="cell-subtitle">${escapeHtml(invoice.description)}</small></td><td>${prettyDate(invoice.date)}</td><td class="money-cell">$${Number(invoice.amount).toFixed(2)}</td><td>${statusPill(invoice.status)}</td><td class="actions-cell">${actionButton('view-invoice', invoice.id, 'View invoice', '↗')}${invoice.status !== 'Paid' ? actionButton('pay-invoice', invoice.id, 'Mark invoice paid', '✓') : ''}${actionButton('delete-invoice', invoice.id, 'Delete invoice', '×', 'danger-icon')}</td></tr>`;
}
function searchField(placeholder, label) {
  return `<label class="search-wrap"><span aria-hidden="true">⌕</span><input type="search" class="table-search" placeholder="${escapeHtml(placeholder)}" aria-label="${escapeHtml(label)}" /></label>`;
}

let users = load(STORAGE.users, []);
let patients = load(STORAGE.patients, seeds.patients);
let appointments = load(STORAGE.appointments, seeds.appointments);
let doctors = load(STORAGE.doctors, seeds.doctors);
let departments = load(STORAGE.departments, seeds.departments);
let invoices = load(STORAGE.invoices, seeds.invoices);
let notifications = load(STORAGE.notifications, []);
let currentUser = null;
let currentPage = 'dashboard';
const authView = $('authView');
const appView = $('appView');
const loginForm = $('loginForm');
const registerForm = $('registerForm');

function showAuth(mode = 'login') {
  authView.classList.remove('hidden');
  appView.classList.add('hidden');
  document.querySelectorAll('.tab').forEach((button) => {
    const active = button.dataset.auth === mode;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
  });
  loginForm.classList.toggle('hidden', mode !== 'login');
  registerForm.classList.toggle('hidden', mode !== 'register');
}
function enter(user) {
  currentUser = user;
  authView.classList.add('hidden');
  appView.classList.remove('hidden');
  updateAccount();
  render('dashboard');
}
function updateAccount() {
  const name = currentUser?.name || 'Admin User';
  const role = currentUser?.role || 'Administrator';
  $('sideName').textContent = name;
  $('sideRole').textContent = role;
  $('topName').textContent = name;
  $('sideAvatar').textContent = initials(name);
  $('topAvatar').textContent = initials(name);
}
function persist(collection) {
  const keys = { patients, appointments, doctors, departments, invoices, notifications, users };
  save(STORAGE[collection], keys[collection]);
}
function countPatientsToday() {
  return patients.filter((patient) => patient.joined === day()).length;
}
function dashboardChart() {
  const totals = Array.from({ length: 7 }, (_, index) => {
    const date = day(index - 6);
    return appointments.filter((appointment) => appointment.date === date && appointment.status !== 'Cancelled').length;
  });
  const max = Math.max(3, ...totals);
  const labels = Array.from({ length: 7 }, (_, index) => new Date(`${day(index - 6)}T12:00:00`).toLocaleDateString(undefined, { weekday: 'short' }));
  const bars = totals.map((total, index) => {
    const height = Math.max(8, Math.round((total / max) * 112));
    const x = 36 + index * 64;
    return `<rect x="${x}" y="${138 - height}" width="30" height="${height}" rx="7" fill="${index === 6 ? '#3178ee' : '#dce9ff'}"><title>${labels[index]}: ${total} appointment${total === 1 ? '' : 's'}</title></rect><text x="${x + 15}" y="161" text-anchor="middle">${labels[index]}</text>`;
  }).join('');
  return `<svg class="chart-svg" viewBox="0 0 480 172" role="img" aria-label="Appointments over the last seven days">${[28, 64, 100, 136].map((y) => `<line x1="25" y1="${y}" x2="470" y2="${y}" stroke="#edf1f6" stroke-dasharray="3 5"/>`).join('')}${bars}</svg>`;
}
function dashboard() {
  const todaysAppointments = appointments.filter((item) => item.date === day() && item.status !== 'Cancelled');
  const pendingInvoices = invoices.filter((item) => item.status !== 'Paid');
  const outstanding = pendingInvoices.reduce((total, invoice) => total + Number(invoice.amount || 0), 0);
  const onlineDoctors = doctors.filter((doctor) => doctor.status === 'Available').length;
  const upcoming = appointments.filter((item) => item.date >= day() && item.status !== 'Cancelled').sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)).slice(0, 4);
  const latestPatients = [...patients].sort((a, b) => b.joined.localeCompare(a.joined)).slice(0, 4);
  return `${pageHeading('Dashboard', 'A clear view of today’s care and what your team needs next.', '<button class="primary" data-action="new-appointment"><span>＋</span> New appointment</button>')}
    <section class="welcome-banner"><div class="welcome-copy"><span class="banner-kicker">CAREPOINT HOSPITAL <i></i> ${new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span><h2>Care starts with a<br>connected team.</h2><p>Your hospital at a glance. Everything your team needs, in one thoughtful place.</p><button class="banner-link" data-page="appointments">View today’s schedule <span>→</span></button></div><div class="banner-photo" role="img" aria-label="Hospital care team working together"></div><div class="banner-decoration"></div></section>
    <section class="stats-grid">
      <article class="stat-card"><div class="stat-top"><span>Registered patients</span><span class="stat-icon stat-blue">♙</span></div><strong>${patients.length}</strong><small><span class="trend-up">↗ ${countPatientsToday()} today</span> <span>across all departments</span></small><div class="stat-spark spark-blue"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
      <article class="stat-card"><div class="stat-top"><span>Today’s appointments</span><span class="stat-icon stat-teal">▦</span></div><strong>${todaysAppointments.length}</strong><small><span class="trend-neutral">${appointments.filter((item) => item.status === 'Pending').length} awaiting confirmation</span></small><div class="stat-spark spark-teal"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
      <article class="stat-card"><div class="stat-top"><span>Available doctors</span><span class="stat-icon stat-violet">✚</span></div><strong>${onlineDoctors}<small class="stat-denom"> / ${doctors.length}</small></strong><small><span class="trend-up">Care team</span> <span>across ${departments.length} departments</span></small><div class="stat-spark spark-violet"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
      <article class="stat-card"><div class="stat-top"><span>Outstanding invoices</span><span class="stat-icon stat-amber">$</span></div><strong class="money-stat">$${outstanding.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</strong><small><span class="trend-neutral">${pendingInvoices.length} open invoices</span></small><div class="stat-spark spark-amber"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></article>
    </section>
    <section class="dashboard-grid"><article class="panel chart-panel"><div class="panel-heading"><div><span class="panel-eyebrow">THIS WEEK</span><h3>Appointment activity</h3></div><span class="chart-key"><i></i> Visits</span></div>${dashboardChart()}<p class="chart-caption">Scheduled appointments over the last seven days</p></article>
    <article class="panel schedule-panel"><div class="panel-heading"><div><span class="panel-eyebrow">COMING UP</span><h3>Upcoming appointments</h3></div><button class="subtle-link" data-page="appointments">See all <span>→</span></button></div>${upcoming.length ? `<div class="schedule-list">${upcoming.map((item) => `<div class="schedule-item"><time><strong>${displayTime(item.time)}</strong><small>${prettyDate(item.date)}</small></time><span class="schedule-line"></span><span class="table-avatar">${escapeHtml(initials(patientName(item.patientId)))}</span><span class="schedule-person"><strong>${escapeHtml(patientName(item.patientId))}</strong><small>${escapeHtml(doctorName(item.doctorId))}</small></span>${statusPill(item.status)}</div>`).join('')}</div>` : '<p class="empty-message">No upcoming appointments. Create one to get started.</p>'}</article></section>
    <section class="panel recent-panel"><div class="panel-heading"><div><span class="panel-eyebrow">RECENTLY ADDED</span><h3>Patient directory</h3></div><button class="subtle-link" data-page="patients">All patients <span>→</span></button></div>
      ${table(['PATIENT', 'PATIENT ID', 'DEPARTMENT', 'REGISTERED', 'STATUS'], latestPatients.map((person) => `<tr ${rowSearch(Object.values(person).join(' '))}><td><div class="person-cell"><span class="table-avatar">${escapeHtml(initials(person.name))}</span><span><strong>${escapeHtml(person.name)}</strong><small>${escapeHtml(person.email)}</small></span></div></td><td class="id-cell">${escapeHtml(person.id)}</td><td>${escapeHtml(person.condition)}</td><td>${prettyDate(person.joined)}</td><td>${statusPill('Active')}</td></tr>`), 'No patient records yet.')}</section>`;
}
function patientsPage() {
  return `${pageHeading('Patients', 'Every patient record, thoughtfully organized.', '<button class="primary" data-action="new-patient"><span>＋</span> Register patient</button>')}<section class="panel directory-panel"><div class="panel-heading directory-heading"><div><span class="panel-eyebrow">PATIENT CARE</span><h3>Patient directory <span class="soft-count">${patients.length}</span></h3></div>${searchField('Search name, ID, or department', 'Search patients')}</div>${table(['PATIENT', 'PATIENT ID', 'AGE', 'DEPARTMENT', 'PHONE', 'STATUS', 'ACTIONS'], patients.map(patientRow), 'No patients found. Register a patient to get started.')}</section>`;
}
function appointmentsPage() {
  const sorted = [...appointments].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
  return `${pageHeading('Appointments', 'A coordinated schedule for every patient visit.', '<button class="primary" data-action="new-appointment"><span>＋</span> Book appointment</button>')}<section class="panel directory-panel"><div class="panel-heading directory-heading"><div><span class="panel-eyebrow">SCHEDULE &amp; VISITS</span><h3>Appointment schedule <span class="soft-count">${appointments.filter((item) => item.status !== 'Cancelled').length}</span></h3></div>${searchField('Search patient, doctor, or status', 'Search appointments')}</div>${table(['PATIENT', 'DOCTOR', 'DATE', 'TIME', 'STATUS', 'ACTIONS'], sorted.map(appointmentRow), 'No appointments yet. Book a visit to start the schedule.')}</section>`;
}
function doctorsPage() {
  return `${pageHeading('Doctors', 'Meet the specialists caring for our community.', '<button class="primary" data-action="new-doctor"><span>＋</span> Add doctor</button>')}<div class="doctor-toolbar">${searchField('Search doctors or specialties', 'Search doctors')}<span>${doctors.filter((doctor) => doctor.status === 'Available').length} available today</span></div><section class="doctor-grid">${doctors.map((doctor) => `<article class="doctor-card" ${rowSearch(`${doctor.name} ${doctor.specialty} ${doctor.department}`)}><div class="doctor-photo-wrap"><img class="doctor-photo" src="${escapeHtml(doctor.image)}" alt="${escapeHtml(doctor.name)}" loading="lazy" /><span class="doctor-status ${doctor.status === 'Available' ? 'is-available' : ''}"><i></i>${escapeHtml(doctor.status)}</span><div class="doctor-actions">${actionButton('edit-doctor', doctor.id, 'Edit doctor', '✎')}${actionButton('delete-doctor', doctor.id, 'Remove doctor', '×', 'danger-icon')}</div></div><div class="doctor-info"><span class="doctor-specialty">${escapeHtml(doctor.specialty)}</span><h3>${escapeHtml(doctor.name)}</h3><p>${escapeHtml(doctor.department)} <span>·</span> ${escapeHtml(doctor.experience)} years’ experience</p></div></article>`).join('') || '<p class="empty-message">No doctors listed. Add a doctor to build your care team.</p>'}</section>`;
}
function departmentsPage() {
  return `${pageHeading('Departments', 'Discover the expertise and services across our hospital.', '<button class="primary" data-action="new-department"><span>＋</span> Add department</button>')}<section class="department-grid">${departments.map((department, index) => {
    const team = doctors.filter((doctor) => doctor.department === department.name).length;
    const assigned = appointments.filter((item) => doctorFor(item.doctorId)?.department === department.name && item.status !== 'Cancelled').length;
    return `<article class="department-card"><div class="department-top"><span class="department-icon department-icon-${index % 4}">${escapeHtml(department.icon)}</span><span class="department-menu">${actionButton('edit-department', department.id, 'Edit department', '✎')}${actionButton('delete-department', department.id, 'Delete department', '×', 'danger-icon')}</span></div><span class="panel-eyebrow">${String(index + 1).padStart(2, '0')} / CARE UNIT</span><h3>${escapeHtml(department.name)}</h3><p>${escapeHtml(department.description)}</p><div class="department-foot"><span>✚ &nbsp;${team} ${team === 1 ? 'specialist' : 'specialists'}</span><span>${assigned} visits</span></div></article>`;
  }).join('') || '<p class="empty-message">No departments yet. Add a department to organize services.</p>'}</section>`;
}
function billingPage() {
  const paid = invoices.filter((invoice) => invoice.status === 'Paid').reduce((total, invoice) => total + Number(invoice.amount || 0), 0);
  const due = invoices.filter((invoice) => invoice.status !== 'Paid').reduce((total, invoice) => total + Number(invoice.amount || 0), 0);
  return `${pageHeading('Billing & invoices', 'Clear, simple billing records for patient services.', '<button class="primary" data-action="new-invoice"><span>＋</span> Create invoice</button>')}<section class="billing-summary"><article class="billing-stat"><span>Collected payments</span><strong>$${paid.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong><small>Across ${invoices.filter((invoice) => invoice.status === 'Paid').length} paid invoices</small></article><article class="billing-stat"><span>Outstanding balance</span><strong>$${due.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong><small>${invoices.filter((invoice) => invoice.status !== 'Paid').length} invoices to follow up</small></article><article class="billing-stat"><span>Total invoices</span><strong>${invoices.length}</strong><small>All patient billing records</small></article></section><section class="panel directory-panel"><div class="panel-heading directory-heading"><div><span class="panel-eyebrow">PATIENT ACCOUNTS</span><h3>Recent invoices <span class="soft-count">${invoices.length}</span></h3></div>${searchField('Search invoice or patient', 'Search invoices')}</div>${table(['INVOICE', 'PATIENT & SERVICE', 'DATE', 'AMOUNT', 'PAYMENT STATUS', 'ACTIONS'], [...invoices].sort((a, b) => b.date.localeCompare(a.date)).map(invoiceRow), 'No invoices yet. Create an invoice to get started.')}</section><p class="demo-disclaimer">Demo billing only. This workspace does not process payments.</p>`;
}
function profilePage() {
  return `${pageHeading('My profile', 'Your account details and workspace preferences.')}<div class="profile-layout"><section class="panel profile-summary"><span class="avatar profile-avatar">${escapeHtml(initials(currentUser.name))}</span><h2>${escapeHtml(currentUser.name)}</h2><p>${escapeHtml(currentUser.role)}</p><span class="profile-active"><i></i> Active account</span><div class="profile-divider"></div><small>CAREPOINT HOSPITAL</small></section><section class="panel profile-edit"><span class="panel-eyebrow">ACCOUNT DETAILS</span><h3>Personal information</h3><p class="profile-description">Keep your contact details up to date.</p><form class="form-grid" data-form="profile"><label class="field"><span>Full name</span><input name="name" value="${escapeHtml(currentUser.name)}" required /></label><label class="field"><span>Email address</span><input name="email" type="email" value="${escapeHtml(currentUser.email)}" disabled /><small>Email address cannot be changed in this demo.</small></label><label class="field"><span>Role</span><input value="${escapeHtml(currentUser.role)}" disabled /></label><label class="field"><span>Hospital</span><input value="CarePoint Hospital" disabled /></label><div class="form-actions"><button class="primary" type="submit">Save changes <span>→</span></button></div></form></section></div>`;
}
const pages = { dashboard, patients: patientsPage, appointments: appointmentsPage, doctors: doctorsPage, departments: departmentsPage, billing: billingPage, profile: profilePage };
function render(page = currentPage) {
  if (!pages[page]) page = 'dashboard';
  currentPage = page;
  const titles = { dashboard: 'Dashboard', patients: 'Patients', appointments: 'Appointments', doctors: 'Doctors', departments: 'Departments', billing: 'Billing', profile: 'My profile' };
  $('pageTitle').textContent = titles[page];
  $('pageContent').innerHTML = pages[page]();
  document.querySelectorAll('.nav[data-page]').forEach((button) => button.classList.toggle('active', button.dataset.page === page));
  $('patientNavCount').textContent = patients.length;
  $('sidebar').classList.remove('sidebar-open');
  appView.classList.remove('menu-open');
}

function modal(title, subtitle, content, formType = '', submitLabel = 'Save changes') {
  $('modalRoot').innerHTML = `<div class="modal-backdrop" data-action="dismiss-modal"><section class="modal-card" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><div class="modal-head"><div><span class="panel-eyebrow">CAREPOINT WORKSPACE</span><h2 id="modalTitle">${escapeHtml(title)}</h2><p>${escapeHtml(subtitle)}</p></div><button type="button" class="modal-close" data-action="close-modal" aria-label="Close dialog">×</button></div>${formType ? `<form data-form="${formType}">` : '<div>'}${content}<div class="form-actions"><button type="button" class="secondary-button" data-action="close-modal">Cancel</button>${formType ? `<button type="submit" class="primary">${escapeHtml(submitLabel)} <span>→</span></button>` : ''}</div>${formType ? '</form>' : '</div>'}</section></div>`;
  $('modalRoot').querySelector('input,select,textarea')?.focus();
}
function inputField(label, name, value = '', options = {}) {
  const required = options.required === false ? '' : ' required';
  const type = options.type || 'text';
  const min = options.min !== undefined ? ` min="${options.min}"` : '';
  const placeholder = options.placeholder ? ` placeholder="${escapeHtml(options.placeholder)}"` : '';
  return `<label class="field"><span>${escapeHtml(label)}</span><input name="${name}" type="${type}" value="${escapeHtml(value)}"${placeholder}${min}${required} /></label>`;
}
function selectField(label, name, options, selected, emptyLabel) {
  const values = options.map((option) => typeof option === 'string' ? { value: option, label: option } : option);
  return `<label class="field"><span>${escapeHtml(label)}</span><select name="${name}" required>${emptyLabel ? `<option value="">${escapeHtml(emptyLabel)}</option>` : ''}${values.map((option) => `<option value="${escapeHtml(option.value)}"${option.value === selected ? ' selected' : ''}>${escapeHtml(option.label)}</option>`).join('')}</select></label>`;
}
function patientForm(patient) {
  const editing = Boolean(patient);
  modal(editing ? 'Edit patient' : 'Register a patient', editing ? 'Update this patient’s contact and care details.' : 'Add a patient to the CarePoint directory.', `<div class="form-grid">${inputField('Full name', 'name', patient?.name || '')}${inputField('Age', 'age', patient?.age ?? '', { type: 'number', min: 0 })}${selectField('Gender', 'gender', ['Female', 'Male', 'Other'], patient?.gender || 'Female')}${inputField('Phone number', 'phone', patient?.phone || '', { type: 'tel' })}${inputField('Email address', 'email', patient?.email || '', { type: 'email' })}${selectField('Department', 'condition', departments.map((department) => department.name), patient?.condition || departments[0]?.name || '')}</div>`, `patient:${editing ? patient.id : 'new'}`, editing ? 'Save patient' : 'Register patient');
}
function appointmentForm(appointment) {
  const editing = Boolean(appointment);
  const patientOptions = patients.map((patient) => ({ value: patient.id, label: `${patient.name} · ${patient.id}` }));
  const doctorOptions = doctors.map((doctor) => ({ value: doctor.id, label: `${doctor.name} · ${doctor.specialty}` }));
  if (!patientOptions.length || !doctorOptions.length) {
    toast(!patientOptions.length ? 'Register a patient before booking an appointment.' : 'Add a doctor before booking an appointment.');
    if (!patientOptions.length) render('patients'); else render('doctors');
    return;
  }
  modal(editing ? 'Edit appointment' : 'Book an appointment', editing ? 'Update the details for this patient visit.' : 'Coordinate a visit with one of your care team members.', `<div class="form-grid">${selectField('Patient', 'patientId', patientOptions, appointment?.patientId || '', 'Choose a patient')}${selectField('Doctor', 'doctorId', doctorOptions, appointment?.doctorId || '', 'Choose a doctor')}${inputField('Appointment date', 'date', appointment?.date || day(), { type: 'date' })}${inputField('Appointment time', 'time', appointment?.time || '09:00', { type: 'time' })}${selectField('Visit status', 'status', ['Confirmed', 'Pending', 'Completed'], appointment?.status || 'Confirmed')}<label class="field"><span>Visit reason</span><textarea name="reason" rows="2" required>${escapeHtml(appointment?.reason || '')}</textarea></label></div>`, `appointment:${editing ? appointment.id : 'new'}`, editing ? 'Save appointment' : 'Book appointment');
}
function doctorForm(doctor) {
  const editing = Boolean(doctor);
  const specialties = [...new Set([...departments.map((department) => department.name), ...(doctor ? [doctor.specialty] : [])])];
  modal(editing ? 'Edit doctor profile' : 'Add a doctor', editing ? 'Update this specialist’s details and availability.' : 'Add a specialist to your hospital care team.', `<div class="form-grid">${inputField('Full name', 'name', doctor?.name || '', { placeholder: 'Dr. Full Name' })}${inputField('Specialty', 'specialty', doctor?.specialty || '')}${selectField('Department', 'department', departments.map((department) => department.name), doctor?.department || departments[0]?.name || '', 'Choose a department')}${inputField('Years of experience', 'experience', doctor?.experience ?? '', { type: 'number', min: 0 })}${selectField('Availability', 'status', ['Available', 'On leave'], doctor?.status || 'Available')}${inputField('Profile image URL', 'image', doctor?.image || '', { required: false, placeholder: 'Optional image URL' })}</div>`, `doctor:${editing ? doctor.id : 'new'}`, editing ? 'Save profile' : 'Add doctor');
}
function departmentForm(department) {
  const editing = Boolean(department);
  modal(editing ? 'Edit department' : 'Add a department', 'Organize your hospital services and specialties.', `<div class="form-grid">${inputField('Department name', 'name', department?.name || '')}${inputField('Department icon', 'icon', department?.icon || '✚', { placeholder: 'e.g. ✚' })}<label class="field field-wide"><span>Description</span><textarea name="description" rows="3" required>${escapeHtml(department?.description || '')}</textarea></label></div>`, `department:${editing ? department.id : 'new'}`, editing ? 'Save department' : 'Add department');
}
function invoiceForm() {
  if (!patients.length) {
    toast('Register a patient before creating an invoice.');
    render('patients');
    return;
  }
  modal('Create an invoice', 'Add a sample billing record to a patient account.', `<div class="form-grid">${selectField('Patient', 'patientId', patients.map((patient) => ({ value: patient.id, label: `${patient.name} · ${patient.id}` })), '', 'Choose a patient')}${inputField('Amount (USD)', 'amount', '', { type: 'number', min: 0 })}${inputField('Invoice date', 'date', day(), { type: 'date' })}<label class="field field-wide"><span>Service description</span><input name="description" required placeholder="e.g. Consultation" /></label></div>`, 'invoice:new', 'Create invoice');
}
function closeModal() { $('modalRoot').innerHTML = ''; }
let confirmationResolver = null;
function confirmDelete(message, confirmLabel = 'Delete') {
  return new Promise((resolve) => {
    confirmationResolver = resolve;
    $('modalRoot').innerHTML = `<div class="modal-backdrop" data-action="dismiss-confirm"><section class="modal-card confirmation-card" role="alertdialog" aria-modal="true" aria-labelledby="confirmTitle"><div class="modal-head"><div><span class="panel-eyebrow">PLEASE CONFIRM</span><h2 id="confirmTitle">Are you sure?</h2><p>${escapeHtml(message)}</p></div><button type="button" class="modal-close" data-confirm-choice="cancel" aria-label="Close confirmation">×</button></div><div class="form-actions"><button type="button" class="secondary-button" data-confirm-choice="cancel">Keep it</button><button type="button" class="primary danger-button" data-confirm-choice="confirm">${escapeHtml(confirmLabel)}</button></div></section></div>`;
    $('modalRoot').querySelector('[data-confirm-choice="confirm"]').focus();
  });
}
function settleConfirmation(confirmed) {
  if (!confirmationResolver) return;
  const resolve = confirmationResolver;
  confirmationResolver = null;
  closeModal();
  resolve(confirmed);
}

function viewPatient(patient) {
  modal('Patient details', 'A summary of this patient’s directory record.', `<div class="detail-profile"><span class="avatar profile-avatar">${escapeHtml(initials(patient.name))}</span><div><h3>${escapeHtml(patient.name)}</h3><span class="id-cell">${escapeHtml(patient.id)}</span></div></div><div class="detail-grid"><div><small>AGE</small><strong>${escapeHtml(patient.age)} years</strong></div><div><small>GENDER</small><strong>${escapeHtml(patient.gender)}</strong></div><div><small>PHONE</small><strong>${escapeHtml(patient.phone)}</strong></div><div><small>EMAIL</small><strong>${escapeHtml(patient.email)}</strong></div><div><small>DEPARTMENT</small><strong>${escapeHtml(patient.condition)}</strong></div><div><small>REGISTERED</small><strong>${prettyDate(patient.joined)}</strong></div></div>`, '', '');
}
function viewInvoice(invoice) {
  modal('Invoice details', 'Sample invoice · CarePoint Hospital', `<div class="invoice-paper"><div class="invoice-brand"><span class="brand-mark"><svg viewBox="0 0 40 40"><path d="M15 5h10v10h10v10H25v10H15V25H5V15h10z"/></svg></span><strong>CarePoint Hospital</strong></div><div class="invoice-number"><span>INVOICE</span><strong>${escapeHtml(invoice.id)}</strong></div><hr><div class="invoice-detail"><span>Billed to</span><strong>${escapeHtml(patientName(invoice.patientId))}</strong></div><div class="invoice-detail"><span>Service</span><strong>${escapeHtml(invoice.description)}</strong></div><div class="invoice-detail"><span>Invoice date</span><strong>${prettyDate(invoice.date)}</strong></div><div class="invoice-total"><span>Total due</span><strong>$${Number(invoice.amount).toFixed(2)}</strong></div><div class="invoice-detail">${statusPill(invoice.status)}</div></div>`, '', '');
}
function notificationList() {
  const pendingAppointments = appointments.filter((item) => item.status === 'Pending').length;
  const pendingBills = invoices.filter((item) => item.status !== 'Paid').length;
  const items = [];
  if (pendingAppointments) items.push({ icon: '▦', text: `${pendingAppointments} appointment${pendingAppointments === 1 ? '' : 's'} awaiting confirmation`, page: 'appointments' });
  if (pendingBills) items.push({ icon: '$', text: `${pendingBills} invoice${pendingBills === 1 ? '' : 's'} need follow-up`, page: 'billing' });
  if (!items.length) items.push({ icon: '✓', text: 'You’re all caught up. No pending items.', page: 'dashboard' });
  $('notificationMenu').innerHTML = `<div class="notification-head"><strong>Notifications</strong><span>YOUR WORKSPACE</span></div>${items.map((item) => `<button class="notification-item" data-page="${item.page}"><span class="notification-item-icon">${item.icon}</span><span>${escapeHtml(item.text)}</span><span>→</span></button>`).join('')}<div class="notification-foot">Updates from your CarePoint workspace</div>`;
}

document.querySelectorAll('.tab').forEach((button) => button.addEventListener('click', () => showAuth(button.dataset.auth)));
loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = $('loginEmail').value.trim().toLowerCase();
  const password = $('loginPassword').value;
  let user = users.find((item) => item.email.toLowerCase() === email && item.password === password);
  if (email === 'admin@carepoint.com' && password === 'admin123') {
    user = { name: localStorage.getItem('carepointAdminProfile') || 'Admin User', email, role: 'Administrator' };
  }
  if (!user) {
    toast('Those details do not match an account. Try the demo login or create an account.');
    return;
  }
  enter(user);
});
registerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = $('regEmail').value.trim().toLowerCase();
  if (email === 'admin@carepoint.com' || users.some((user) => user.email.toLowerCase() === email)) {
    toast('That email is already in use. Please sign in instead.');
    return;
  }
  const user = { name: $('regName').value.trim(), email, password: $('regPassword').value, role: $('regRole').value };
  users.push(user);
  persist('users');
  registerForm.reset();
  toast('Your account is ready. Welcome to CarePoint.');
  enter(user);
});
$('logoutBtn').addEventListener('click', () => {
  currentUser = null;
  closeModal();
  showAuth();
  toast('You have safely logged out.');
});
$('notificationButton').addEventListener('click', () => {
  const menu = $('notificationMenu');
  const opening = menu.classList.contains('hidden');
  if (opening) notificationList();
  menu.classList.toggle('hidden', !opening);
  $('notificationButton').setAttribute('aria-expanded', String(opening));
});
document.addEventListener('click', async (event) => {
  const confirmationChoice = event.target.closest('[data-confirm-choice]');
  if (confirmationChoice) {
    settleConfirmation(confirmationChoice.dataset.confirmChoice === 'confirm');
    return;
  }
  const confirmationBackdrop = event.target.closest('[data-action="dismiss-confirm"]');
  if (confirmationBackdrop && event.target === confirmationBackdrop) {
    settleConfirmation(false);
    return;
  }
  const target = event.target.closest('[data-page]');
  if (target) {
    event.preventDefault();
    const page = target.dataset.page;
    if (pages[page]) render(page);
    $('notificationMenu').classList.add('hidden');
  }
  const actionElement = event.target.closest('[data-action]');
  if (!actionElement) {
    if (!event.target.closest('.notification-wrap')) {
      $('notificationMenu').classList.add('hidden');
      $('notificationButton').setAttribute('aria-expanded', 'false');
    }
    return;
  }
  const { action, id } = actionElement.dataset;
  if (action === 'toggle-menu') {
    appView.classList.toggle('menu-open');
    $('sidebar').classList.toggle('sidebar-open');
  } else if (action === 'close-menu') {
    appView.classList.remove('menu-open');
    $('sidebar').classList.remove('sidebar-open');
  } else if (action === 'close-modal' || (action === 'dismiss-modal' && event.target === actionElement)) {
    closeModal();
  } else if (action === 'new-patient') patientForm();
  else if (action === 'new-appointment') appointmentForm();
  else if (action === 'new-doctor') doctorForm();
  else if (action === 'new-department') departmentForm();
  else if (action === 'new-invoice') invoiceForm();
  else if (action === 'view-patient') {
    const patient = patients.find((item) => item.id === id);
    if (patient) viewPatient(patient);
  } else if (action === 'edit-patient') {
    const patient = patients.find((item) => item.id === id);
    if (patient) patientForm(patient);
  } else if (action === 'delete-patient') {
    if (await confirmDelete('Delete this patient and their linked appointments and invoices? This cannot be undone.')) {
      patients = patients.filter((item) => item.id !== id);
      appointments = appointments.filter((item) => item.patientId !== id);
      invoices = invoices.filter((item) => item.patientId !== id);
      persist('patients'); persist('appointments'); persist('invoices'); render();
      toast('Patient and linked demo records deleted.');
    }
  } else if (action === 'edit-appointment') {
    const appointment = appointments.find((item) => item.id === id);
    if (appointment) appointmentForm(appointment);
  } else if (action === 'cancel-appointment') {
    if (await confirmDelete('Cancel this appointment?', 'Cancel appointment')) {
      appointments = appointments.map((item) => item.id === id ? { ...item, status: 'Cancelled' } : item);
      persist('appointments'); render(); toast('Appointment cancelled.');
    }
  } else if (action === 'edit-doctor') {
    const doctor = doctors.find((item) => item.id === id);
    if (doctor) doctorForm(doctor);
  } else if (action === 'delete-doctor') {
    const linked = appointments.some((item) => item.doctorId === id && item.status !== 'Cancelled');
    if (linked) toast('This doctor has linked appointments. Reassign or remove those visits first.');
    else if (await confirmDelete('Remove this doctor from the care team?')) {
      doctors = doctors.filter((item) => item.id !== id);
      persist('doctors'); render(); toast('Doctor profile removed.');
    }
  } else if (action === 'edit-department') {
    const department = departments.find((item) => item.id === id);
    if (department) departmentForm(department);
  } else if (action === 'delete-department') {
    const department = departments.find((item) => item.id === id);
    const linked = doctors.some((doctor) => doctor.department === department?.name);
    if (linked) toast('This department has assigned doctors. Update their department first.');
    else if (await confirmDelete('Delete this department?')) {
      departments = departments.filter((item) => item.id !== id);
      persist('departments'); render(); toast('Department deleted.');
    }
  } else if (action === 'view-invoice') {
    const invoice = invoices.find((item) => item.id === id);
    if (invoice) viewInvoice(invoice);
  } else if (action === 'pay-invoice') {
    const invoice = invoices.find((item) => item.id === id);
    if (invoice) {
      invoice.status = 'Paid';
      persist('invoices'); render(); toast(`${invoice.id} marked as paid.`);
    }
  } else if (action === 'delete-invoice') {
    if (await confirmDelete('Delete this invoice?')) {
      invoices = invoices.filter((item) => item.id !== id);
      persist('invoices'); render(); toast('Invoice deleted.');
    }
  }
});
document.addEventListener('input', (event) => {
  if (!event.target.matches('.table-search')) return;
  const query = event.target.value.trim().toLowerCase();
  const container = event.target.closest('.panel, .doctor-toolbar')?.parentElement || $('pageContent');
  container.querySelectorAll('[data-search]').forEach((row) => {
    row.classList.toggle('search-hidden', !row.dataset.search.includes(query));
  });
});
document.addEventListener('submit', (event) => {
  const form = event.target.closest('[data-form]');
  if (!form) return;
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const [type, id] = form.dataset.form.split(':');
  if (type === 'profile') {
    currentUser.name = data.name.trim();
    if (currentUser.email === 'admin@carepoint.com') {
      localStorage.setItem('carepointAdminProfile', currentUser.name);
    } else {
      users = users.map((user) => user.email === currentUser.email ? { ...user, name: currentUser.name } : user);
      persist('users');
    }
    updateAccount(); render('profile'); toast('Your profile has been updated.');
  } else if (type === 'patient') {
    const existing = id === 'new' ? null : patients.find((item) => item.id === id);
    const record = { ...(existing || {}), ...data, age: Number(data.age), id: existing?.id || idFor(patients, 'PT'), joined: existing?.joined || day() };
    if (existing) patients = patients.map((item) => item.id === id ? record : item);
    else patients.unshift(record);
    persist('patients'); closeModal(); render('patients'); toast(existing ? 'Patient record updated.' : 'Patient registered successfully.');
  } else if (type === 'appointment') {
    const existing = id === 'new' ? null : appointments.find((item) => item.id === id);
    const record = { ...(existing || {}), ...data, id: existing?.id || idFor(appointments, 'APT') };
    if (existing) appointments = appointments.map((item) => item.id === id ? record : item);
    else appointments.push(record);
    persist('appointments'); closeModal(); render('appointments'); toast(existing ? 'Appointment updated.' : 'Appointment booked.');
  } else if (type === 'doctor') {
    const existing = id === 'new' ? null : doctors.find((item) => item.id === id);
    const record = { ...(existing || {}), ...data, experience: Number(data.experience), image: data.image || photo('photo-1612349317150-e413f6a5b16d'), id: existing?.id || idFor(doctors, 'DR') };
    if (existing) doctors = doctors.map((item) => item.id === id ? record : item);
    else doctors.push(record);
    persist('doctors'); closeModal(); render('doctors'); toast(existing ? 'Doctor profile updated.' : 'Doctor added to the care team.');
  } else if (type === 'department') {
    const existing = id === 'new' ? null : departments.find((item) => item.id === id);
    if (existing && existing.name !== data.name) doctors = doctors.map((doctor) => doctor.department === existing.name ? { ...doctor, department: data.name } : doctor);
    const record = { ...(existing || {}), ...data, id: existing?.id || idFor(departments, 'DEP') };
    if (existing) departments = departments.map((item) => item.id === id ? record : item);
    else departments.push(record);
    persist('departments'); persist('doctors'); closeModal(); render('departments'); toast(existing ? 'Department updated.' : 'Department added.');
  } else if (type === 'invoice') {
    invoices.push({ ...data, id: idFor(invoices, 'INV'), amount: Number(data.amount), status: 'Pending' });
    persist('invoices'); closeModal(); render('billing'); toast('Invoice created.');
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (confirmationResolver) settleConfirmation(false);
    else closeModal();
    $('notificationMenu').classList.add('hidden');
    appView.classList.remove('menu-open');
    $('sidebar').classList.remove('sidebar-open');
  }
});

$('todayLabel').textContent = new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
$('footerYear').textContent = new Date().getFullYear();
showAuth();
