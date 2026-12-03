import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema(
  {
    guestName: {
      type: String,
      required: [true, 'Guest name is required'],
      trim: true,
    },
    phoneNumber: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    checkInDate: {
      type: Date,
      required: [true, 'Check-in date is required'],
    },
    checkOutDate: {
      type: Date,
      required: [true, 'Check-out date is required'],
    },
    adults: {
      type: Number,
      required: true,
      min: 1,
      default: 2,
    },
    children: {
      type: Number,
      min: 0,
      default: 0,
    },
    preferredRoom: {
      type: String,
      required: [true, 'Preferred room is required'],
      trim: true,
    },
    specialRequirements: {
      type: String,
      trim: true,
      default: '',
    },
    source: {
      type: String,
      enum: ['whatsapp_modal', 'contact_page'],
      default: 'whatsapp_modal',
    },
    status: {
      type: String,
      enum: ['pending', 'contacted', 'archived'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

const Enquiry = mongoose.model('Enquiry', enquirySchema);
export default Enquiry;
