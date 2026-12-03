import mongoose from 'mongoose';
import Contact from '../models/Contact.js';

export const submitContact = async (req, res, next) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: 'Name, email, and message are required.',
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(201).json({
        success: true,
        persisted: false,
        message: 'Message received (database offline).',
      });
    }

    const contact = await Contact.create({
      name,
      email,
      phone,
      subject,
      message,
    });

    return res.status(201).json({
      success: true,
      persisted: true,
      message: 'Thank you for reaching out. Our concierge will respond shortly.',
      data: contact,
    });
  } catch (error) {
    return next(error);
  }
};
