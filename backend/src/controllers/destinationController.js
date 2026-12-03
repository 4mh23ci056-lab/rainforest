import mongoose from 'mongoose';
import Destination from '../models/Destination.js';
import { DEFAULT_DESTINATIONS } from '../config/defaultDestinations.js';
import { enrichDestinationsWithRoutes } from '../services/googleRoutesService.js';

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

async function ensureSeededIfEmpty() {
  const count = await Destination.countDocuments();
  if (count === 0) {
    await Destination.insertMany(DEFAULT_DESTINATIONS);
  }
}

export const getDestinations = async (req, res, next) => {
  try {
    const includeUnpublished = req.query.includeUnpublished === 'true';
    let items;

    if (mongoose.connection.readyState === 1) {
      await ensureSeededIfEmpty();
      const filter = includeUnpublished ? {} : { published: true };
      const docs = await Destination.find(filter).sort({ displayOrder: 1, createdAt: 1 }).lean();
      items = docs;
    } else {
      items = includeUnpublished
        ? DEFAULT_DESTINATIONS
        : DEFAULT_DESTINATIONS.filter((d) => d.published !== false);
    }

    const result = await enrichDestinationsWithRoutes(items);
    return res.status(200).json({
      success: true,
      count: result.destinations.length,
      origin: result.origin,
      data: result.destinations,
    });
  } catch (error) {
    return next(error);
  }
};

export const createDestination = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected. Connect MongoDB to persist new destinations.',
      });
    }

    const {
      name,
      category,
      filterGroups,
      travelLabel,
      description,
      fullDescription,
      highlights,
      bestTimeToVisit,
      image,
      latitude,
      longitude,
      approximateDistanceKm,
      approximateDurationText,
      featured,
      published,
      displayOrder,
    } = req.body;

    if (
      !name ||
      !category ||
      !description ||
      !image ||
      latitude === undefined ||
      longitude === undefined ||
      approximateDistanceKm === undefined ||
      !approximateDurationText
    ) {
      return res.status(400).json({
        success: false,
        message: 'Missing required destination fields.',
      });
    }

    const slug = slugify(req.body.slug || name);
    const created = await Destination.create({
      slug,
      name,
      category,
      filterGroups: Array.isArray(filterGroups) ? filterGroups : [],
      travelLabel,
      description,
      fullDescription,
      highlights: Array.isArray(highlights) ? highlights : [],
      bestTimeToVisit,
      image,
      latitude: Number(latitude),
      longitude: Number(longitude),
      approximateDistanceKm: Number(approximateDistanceKm),
      approximateDurationText,
      featured: Boolean(featured),
      published: published !== false,
      displayOrder: Number(displayOrder) || 0,
    });

    return res.status(201).json({ success: true, data: created });
  } catch (error) {
    return next(error);
  }
};

export const updateDestination = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected.',
      });
    }

    const updated = await Destination.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }

    return res.status(200).json({ success: true, data: updated });
  } catch (error) {
    return next(error);
  }
};

export const deleteDestination = async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.status(503).json({
        success: false,
        message: 'Database not connected.',
      });
    }

    const deleted = await Destination.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }

    return res.status(200).json({ success: true, message: 'Destination deleted.' });
  } catch (error) {
    return next(error);
  }
};
