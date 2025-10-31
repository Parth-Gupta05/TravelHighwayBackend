import {Experience} from '../models/experiences.model.js'

// Get all experiences
const getAllExperiences = async (req, res) => {
    try {
        const experiences = await Experience.find();
        res.status(200).json({
            success: true,
            data: experiences
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching experiences',
            error: error.message
        });
    }
};

// Get experience by ID with slot availability
const getExperienceById = async (req, res) => {
    try {
    const { id } = req.params;
    const experience = await Experience.findById(id);
        
        if (!experience) {
            return res.status(404).json({
                success: false,
                message: 'Experience not found'
            });
        }

        // Create availableSlots by combining each date with each timeslot entry.
        // Model stores `dates` as Date[] and `timeslots` as [{ time, slotsQty }].
        const dates = Array.isArray(experience.dates) ? experience.dates : [];
        const timeslots = Array.isArray(experience.timeslots) ? experience.timeslots : [];

        const availableSlots = dates.flatMap((date) => {
            const dateIso = (date && typeof date.toISOString === 'function') ? date.toISOString() : new Date(date).toISOString();
            return timeslots.map((ts) => {
                // timeslot may be an object { time, slotsQty } or a plain string (backwards compatibility)
                if (ts && typeof ts === 'object') {
                    return {
                        date: dateIso,
                        time: ts.time,
                        slotsQty: typeof ts.slotsQty === 'number' ? ts.slotsQty : null
                    };
                }

                return {
                    date: dateIso,
                    time: String(ts),
                    slotsQty: null
                };
            });
        });

        // Creating a response object with experience details and available slots
        const response = {
            ...experience.toObject(),
            availableSlots
        };

        res.status(200).json({
            success: true,
            data: response
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: 'Error fetching experience details',
            error: error.message
        });
    }
};

export {
    getAllExperiences,
    getExperienceById
}
