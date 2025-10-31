import express from 'express'
import { getAllExperiences, getExperienceById } from '../controllers/experience.controller.js';

const router = express.Router();

// GET /experiences - Get all experiences
router.get('/', getAllExperiences);

// GET /experiences/:id - Get experience by ID with slot availability
router.get('/:id', getExperienceById);


export default router