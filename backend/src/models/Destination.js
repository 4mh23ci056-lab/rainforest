import mongoose from 'mongoose';

const destinationSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: [true, 'Destination name is required'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Destination category is required'],
      trim: true,
    },
    filterGroups: {
      type: [String],
      default: [],
    },
    travelLabel: {
      type: String,
      trim: true,
      default: 'Curated Excursion',
    },
    description: {
      type: String,
      required: [true, 'Short description is required'],
      trim: true,
    },
    fullDescription: {
      type: String,
      trim: true,
      default: '',
    },
    highlights: {
      type: [String],
      default: [],
    },
    bestTimeToVisit: {
      type: String,
      trim: true,
      default: '',
    },
    image: {
      type: String,
      required: [true, 'Destination image path or URL is required'],
      trim: true,
    },
    latitude: {
      type: Number,
      required: [true, 'Latitude is required'],
    },
    longitude: {
      type: Number,
      required: [true, 'Longitude is required'],
    },
    approximateDistanceKm: {
      type: Number,
      required: [true, 'Approximate distance in km is required'],
      min: 0,
    },
    approximateDurationText: {
      type: String,
      required: [true, 'Approximate driving duration is required'],
      trim: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    published: {
      type: Boolean,
      default: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

const Destination = mongoose.model('Destination', destinationSchema);
export default Destination;
