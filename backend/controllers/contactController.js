const mongoose = require('mongoose');
const Contact = require('../models/Contact');
const sendEmail = require('../utils/sendEmail');

const isValidEmail = (email) => /^\S+@\S+\.\S+$/.test(email);
const isDbConnected = () => mongoose.connection.readyState === 1;

const createContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ success: false, message: 'Please enter a valid email' });
    }

    if (message.length < 10) {
      return res.status(400).json({ success: false, message: 'Message must be at least 10 characters' });
    }

    let savedContact = null;
    if (isDbConnected()) {
      savedContact = await Contact.create({ name, email, subject, message });
    }

    await sendEmail({ name, email, subject, message });

    res.status(201).json({
      success: true,
      message: isDbConnected()
        ? 'Message saved successfully in MongoDB'
        : 'Message received. MongoDB is not connected, so it was not saved.',
      data: savedContact
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { createContact };

