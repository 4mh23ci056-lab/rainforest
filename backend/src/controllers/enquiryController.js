import mongoose from 'mongoose';
import Enquiry from '../models/Enquiry.js';

export const createEnquiry = async (req, res, next) => {
  try {
    const {
      guestName,
      phoneNumber,
      checkInDate,
      checkOutDate,
      adults,
      children,
      preferredRoom,
      specialRequirements,
      source,
    } = req.body;

    if (!guestName || !phoneNumber || !checkInDate || !checkOutDate || !preferredRoom) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required booking enquiry fields.',
      });
    }

    const checkIn = new Date(checkInDate);
    const checkOut = new Date(checkOutDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (Number.isNaN(checkIn.getTime()) || Number.isNaN(checkOut.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Invalid check-in or check-out date.',
      });
    }

    if (checkIn < today) {
      return res.status(400).json({
        success: false,
        message: 'Check-in date cannot be in the past.',
      });
    }

    if (checkOut <= checkIn) {
      return res.status(400).json({
        success: false,
        message: 'Check-out date must be after check-in date.',
      });
    }

    if (mongoose.connection.readyState !== 1) {
      return res.status(201).json({
        success: true,
        persisted: false,
        message: 'Enquiry received (database offline; proceed via WhatsApp).',
        data: { guestName, preferredRoom, checkInDate, checkOutDate },
      });
    }

    const enquiry = await Enquiry.create({
      guestName,
      phoneNumber,
      checkInDate: checkIn,
      checkOutDate: checkOut,
      adults: Number(adults) || 2,
      children: Number(children) || 0,
      preferredRoom,
      specialRequirements,
      source: source || 'whatsapp_modal',
    });

    return res.status(201).json({
      success: true,
      persisted: true,
      message: 'Booking enquiry logged successfully.',
      data: enquiry,
    });
  } catch (error) {
    return next(error);
  }
};

export const getEnquiries = async (_req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected.',
      });
    }
    const enquiries = await Enquiry.find().sort({ createdAt: -1 }).limit(100);
    return res.status(200).json({ success: true, count: enquiries.length, data: enquiries });
  } catch (error) {
    return next(error);
  }
};
