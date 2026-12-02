const API_BASE = 'http://localhost:5000/api';
const SERVER_BASE = 'http://localhost:5000';

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
menuBtn?.addEventListener('click', () => navLinks.classList.toggle('show'));
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('show')));

const fallbackData = {
  profile: {
    name: 'Utkarsh Bhati',
    title: 'Full-Stack Developer | MERN Stack & ML Enthusiast',
    bio: 'I build responsive full-stack web applications and machine learning projects including deepfake detection, GAN image identification, spam email detection, games, utilities and student-focused systems.',
    email: 'utkarshbhati05@gmail.com',
    phone: '+91 98114 68868',
    location: 'India',
    github: 'https://github.com/utkarshbhati05',
    linkedin: 'https://www.linkedin.com/',
    photo: 'assets/profile.svg'
  },
  skills: [
    { name: 'HTML5', category: 'Frontend', level: 95 },
    { name: 'CSS3 / Responsive UI', category: 'Frontend', level: 92 },
    { name: 'JavaScript', category: 'Frontend', level: 88 },
    { name: 'React.js', category: 'Frontend', level: 80 },
    { name: 'Node.js', category: 'Backend', level: 82 },
    { name: 'Express.js', category: 'Backend', level: 80 },
    { name: 'MongoDB', category: 'Database', level: 76 },
    { name: 'Python', category: 'Programming', level: 75 },
    { name: 'Machine Learning', category: 'AI/ML', level: 72 },
    { name: 'CNN / GAN Basics', category: 'AI/ML', level: 70 },
    { name: 'Git & GitHub', category: 'Tools', level: 85 },
    { name: 'UI/UX Debugging', category: 'Tools', level: 88 }
  ],
  projects: [
    { title: 'CNN Based Deepfake Video and Image Identification using GAN', description: 'Deepfake video and image detection project using CNN, transfer learning, OpenCV and GAN concepts.', techStack: ['Python', 'CNN', 'TensorFlow', 'OpenCV', 'GAN'], featured: true, icon: '🧠' },
    { title: 'Image Identification using GAN', description: 'Image generation and identification project using Generative Adversarial Networks.', techStack: ['Python', 'GAN', 'Keras'], featured: true, icon: '🤖' },
    { title: 'Spam Email Detection in ML', description: 'Machine learning model to classify spam and normal emails using NLP and Scikit-learn.', techStack: ['Python', 'Scikit-learn', 'NLP'], featured: true, icon: '📧' },
    { title: 'Student Recommendation System', description: 'Academic, career, community and planner recommendation platform for students.', techStack: ['HTML', 'CSS', 'JavaScript', 'Firebase'], featured: true, icon: '🎓' },
    { title: 'Tik Tok Toe Game', description: 'Interactive Tic Tac Toe game built with JavaScript logic and clean UI.', techStack: ['HTML', 'CSS', 'JavaScript'], featured: false, icon: '🎮' },
    { title: 'Gaming Website', description: 'Responsive gaming website with modern UI and landing sections.', techStack: ['HTML', 'CSS', 'JavaScript'], featured: false, icon: '🕹️' },
    { title: 'Stopwatch App', description: 'Simple stopwatch web application with start, stop, reset and time display.', techStack: ['HTML', 'CSS', 'JavaScript'], featured: false, icon: '⏱️' },
    { title: 'ATM Machine System', description: 'ATM simulation project with PIN check, withdrawal, deposit and balance logic.', techStack: ['JavaScript', 'Logic'], featured: false, icon: '🏧' },
    { title: 'Weather App', description: 'Weather forecast application with API-ready dynamic UI.', techStack: ['API', 'JavaScript', 'CSS'], featured: false, icon: '☁️' },
    { title: 'Student Grade Calculator', description: 'Student marks and grade calculation system using JavaScript.', techStack: ['HTML', 'CSS', 'JavaScript'], featured: false, icon: '📊' },
    { title: 'Personal Portfolio Website', description: 'Full-stack portfolio with backend APIs, MVC structure and contact form.', techStack: ['Node.js', 'Express.js', 'MongoDB'], featured: false, icon: '💼' },
    { title: 'Task Planner App', description: 'Productivity app to manage daily tasks and study plans.', techStack: ['JavaScript', 'LocalStorage', 'CSS'], featured: false, icon: '✅' }
  ]
};

const safe = (v, fallback = '') => v || fallback;
const normalizePhoto = (photo) => {
  if (!photo) return 'assets/profile.svg';
  if (photo.startsWith('/uploads')) return `${SERVER_BASE}${photo}`;
  return photo;
};

function renderProfile(profile) {
  const localPhoto = localStorage.getItem('utkarshProfilePhoto');
  document.getElementById('heroName').textContent = safe(profile.name, 'Utkarsh Bhati');
  document.getElementById('heroTitle').textContent = safe(profile.title, 'Full-Stack Developer | ML Enthusiast');
  document.getElementById('heroBio').textContent = safe(profile.bio, fallbackData.profile.bio);
  document.getElementById('quickPhone').textContent = safe(profile.phone, '+91 98114 68868');
  document.getElementById('quickEmail').textContent = safe(profile.email, 'utkarshbhati05@gmail.com');
  document.getElementById('quickLocation').textContent = safe(profile.location, 'India');
  document.getElementById('profileName').textContent = safe(profile.name, 'Utkarsh Bhati');
  document.getElementById('profilePhoto').src = localPhoto || normalizePhoto(profile.photo);
}

function skillCard(skill) {
  const name = Array.isArray(skill) ? skill[0] : skill.name;
  const category = Array.isArray(skill) ? skill[1] : skill.category;
  const level = Array.isArray(skill) ? skill[2] : skill.level;
  return `<div class="skill-card"><h3>${name}</h3><p>${category} • ${level}%</p><div class="bar"><span style="width:${level}%"></span></div></div>`;
}

function projectCard(project) {
  const title = Array.isArray(project) ? project[0] : project.title;
  const description = Array.isArray(project) ? project[1] : project.description;
  const tags = Array.isArray(project) ? project[2] : (project.techStack || []);
  const icon = project.icon || (Array.isArray(project) ? project[3] : '🚀');
  return `<article class="project-item"><div class="thumb">${icon}</div><div><h4>${title}</h4><p>${description}</p><div class="tags">${tags.map(x => `<span>${x}</span>`).join('')}</div></div></article>`;
}

function renderPortfolio(data) {
  renderProfile(data.profile || fallbackData.profile);
  const skills = data.skills?.length ? data.skills : fallbackData.skills;
  const projects = data.projects?.length ? data.projects : fallbackData.projects;
  document.getElementById('skillsGrid').innerHTML = skills.map(skillCard).join('');
  document.getElementById('featuredProjects').innerHTML = projects.filter(p => p.featured).slice(0, 6).map(projectCard).join('');
  document.getElementById('moreProjects').innerHTML = projects.filter(p => !p.featured).map(projectCard).join('');
}

async function loadPortfolio() {
  try {
    const res = await fetch(`${API_BASE}/portfolio`);
    const json = await res.json();
    renderPortfolio(json.data || fallbackData);
  } catch (error) {
    renderPortfolio(fallbackData);
  }
}

const photoInput = document.getElementById('photoInput');
const photoStatus = document.getElementById('photoStatus');
photoInput?.addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    photoStatus.textContent = 'Please select an image file only.';
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    document.getElementById('profilePhoto').src = reader.result;
    localStorage.setItem('utkarshProfilePhoto', reader.result);
    photoStatus.textContent = 'Photo updated locally.';
  };
  reader.readAsDataURL(file);

  try {
    const formData = new FormData();
    formData.append('photo', file);
    const res = await fetch(`${API_BASE}/upload/profile-photo`, { method: 'POST', body: formData });
    const json = await res.json();
    if (json.success && json.photoUrl) {
      const serverPhoto = `${SERVER_BASE}${json.photoUrl}`;
      document.getElementById('profilePhoto').src = serverPhoto;
      localStorage.setItem('utkarshProfilePhoto', serverPhoto);
      photoStatus.textContent = 'Photo uploaded to backend/uploads.';
    }
  } catch (error) {
    photoStatus.textContent = 'Photo saved locally. Backend upload optional.';
  }
});

const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  status.textContent = 'Sending...';
  const payload = Object.fromEntries(new FormData(form).entries());
  try {
    const r = await fetch(`${API_BASE}/contact`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const res = await r.json();
    status.textContent = res.message || 'Message sent successfully.';
    if (res.success) form.reset();
  } catch (err) {
    status.textContent = 'Backend not connected, but form UI is working.';
  }
});

loadPortfolio();

