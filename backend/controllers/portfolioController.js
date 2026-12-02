const mongoose = require('mongoose');
const Profile = require('../models/Profile');
const Project = require('../models/Project');
const Skill = require('../models/Skill');

const defaultProfile = {
  name: 'Utkarsh Bhati',
  title: 'Full-Stack Developer | MERN Stack & ML Enthusiast',
  bio: 'I build responsive full-stack web applications using HTML, CSS, JavaScript, Node.js, Express.js and MongoDB. I have worked on student recommendation, planner, community, portfolio and backend API projects.',
  email: 'utkarshbhati05@gmail.com',
  phone: '+91 98114 68868',
  location: 'India',
  github: 'https://github.com/utkarshbhati05',
  linkedin: 'https://www.linkedin.com/',
  resume: '#',
  photo: 'assets/profile.svg'
};

const defaultProjects = [
  { title: 'CNN Based Deepfake Video and Image Identification using GAN', description: 'Deepfake video and image detection project using CNN, transfer learning, OpenCV and GAN concepts.', techStack: ['Python', 'CNN', 'TensorFlow', 'OpenCV', 'GAN'], githubLink: '#', liveLink: '#', featured: true },
  { title: 'Image Identification using GAN', description: 'Image generation and identification project using Generative Adversarial Networks.', techStack: ['Python', 'GAN', 'Keras'], githubLink: '#', liveLink: '#', featured: true },
  { title: 'Tik Tok Toe Game', description: 'Interactive Tic Tac Toe browser game with clean UI and JavaScript logic.', techStack: ['HTML', 'CSS', 'JavaScript'], githubLink: '#', liveLink: '#', featured: true },
  { title: 'Spam Email Detection in ML', description: 'Machine learning model to classify spam emails using NLP and Scikit-learn.', techStack: ['Python', 'Machine Learning', 'NLP'], githubLink: '#', liveLink: '#', featured: true },
  { title: 'Gaming Website', description: 'Modern responsive gaming website built with HTML, CSS and JavaScript.', techStack: ['HTML', 'CSS', 'JavaScript'], githubLink: '#', liveLink: '#', featured: false },
  { title: 'Stopwatch App', description: 'Simple stopwatch application with start, pause, reset and time display.', techStack: ['HTML', 'CSS', 'JavaScript'], githubLink: '#', liveLink: '#', featured: false },
  { title: 'ATM Machine System', description: 'ATM simulation project with PIN check, balance check, deposit and withdrawal logic.', techStack: ['JavaScript', 'Logic'], githubLink: '#', liveLink: '#', featured: false },
  { title: 'Weather App', description: 'Weather forecast application with dynamic UI and API-ready architecture.', techStack: ['API', 'JavaScript', 'CSS'], githubLink: '#', liveLink: '#', featured: false },
  { title: 'Student Grade Calculator', description: 'Student marks and grade calculation system using JavaScript.', techStack: ['HTML', 'CSS', 'JavaScript'], githubLink: '#', liveLink: '#', featured: false },
  { title: 'Student Recommendation System', description: 'Student-focused academic, career, planner and community recommendation platform.', techStack: ['HTML', 'CSS', 'JavaScript', 'Firebase'], githubLink: '#', liveLink: '#', featured: true },
  { title: 'Personal Portfolio Website', description: 'Full-stack portfolio with dynamic APIs and contact form.', techStack: ['Node.js', 'Express.js', 'MongoDB'], githubLink: '#', liveLink: '#', featured: true },
  { title: 'Task Planner App', description: 'Productivity app to manage daily tasks and study plans.', techStack: ['JavaScript', 'LocalStorage', 'CSS'], githubLink: '#', liveLink: '#', featured: false }
];

const defaultSkills = [
  { name: 'HTML5', category: 'Frontend', level: 95 },
  { name: 'CSS3 / Responsive UI', category: 'Frontend', level: 92 },
  { name: 'JavaScript', category: 'Frontend', level: 86 },
  { name: 'Node.js', category: 'Backend', level: 80 },
  { name: 'Express.js', category: 'Backend', level: 78 },
  { name: 'MongoDB', category: 'Database', level: 75 },
  { name: 'Firebase Auth', category: 'Backend', level: 72 },
  { name: 'REST APIs', category: 'Backend', level: 82 },
  { name: 'Git & GitHub', category: 'Tools', level: 85 },
  { name: 'UI/UX Debugging', category: 'Tools', level: 88 }
];

const isDbConnected = () => mongoose.connection.readyState === 1;

const getPortfolio = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.json({
        success: true,
        source: 'fallback-demo-data',
        message: 'MongoDB is not connected, showing demo portfolio data.',
        data: { profile: defaultProfile, projects: defaultProjects, skills: defaultSkills }
      });
    }

    const profile = await Profile.findOne().lean();
    const projects = await Project.find().sort({ featured: -1, createdAt: -1 }).lean();
    const skills = await Skill.find().sort({ category: 1, level: -1 }).lean();

    res.json({
      success: true,
      source: 'mongodb',
      data: {
        profile: profile || defaultProfile,
        projects: projects.length ? projects : defaultProjects,
        skills: skills.length ? skills : defaultSkills
      }
    });
  } catch (error) {
    next(error);
  }
};

const seedPortfolio = async (req, res, next) => {
  try {
    if (!isDbConnected()) {
      return res.status(503).json({
        success: false,
        message: 'MongoDB is not connected. Fix backend/.env MONGO_URI first.'
      });
    }

    await Profile.deleteMany({});
    await Project.deleteMany({});
    await Skill.deleteMany({});

    await Profile.create(defaultProfile);
    await Project.insertMany(defaultProjects);
    await Skill.insertMany(defaultSkills);

    res.status(201).json({ success: true, message: 'Portfolio data seeded successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = { getPortfolio, seedPortfolio };

