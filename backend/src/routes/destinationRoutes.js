import { Router } from 'express';
import {
  getDestinations,
  createDestination,
  updateDestination,
  deleteDestination,
} from '../controllers/destinationController.js';

const router = Router();

router.get('/', getDestinations);
router.post('/', createDestination);
router.patch('/:id', updateDestination);
router.delete('/:id', deleteDestination);

export default router;
