import express from "express";

const router = express.Router()

router.get("/venues", (req, res) => {
    return res.status(200).json(
        [
            {
                "id": 1,
                "name": "Auditorium Hall",
                "capacity": 200,
                "cost_per_unit": 5500,
                "max_unit": 1,
                "image": "/venues/auditorium.jpg"
            },
            {
                "id": 2,
                "name": "Conference Room",
                "capacity": 15,
                "cost_per_unit": 3500,
                "max_unit": 3,
                "image": "/venues/conference-room.jpg"
            },
            {
                "id": 3,
                "name": "Presentation Room",
                "capacity": 50,
                "cost_per_unit": 700,
                "max_unit": 2,
                "image": "/venues/presentation-room.jpg"
            },
            {
                "id": 4,
                "name": "Large Meeting Room",
                "capacity": 10,
                "cost_per_unit": 900,
                "max_unit": 4,
                "image": "/venues/meeting-room.jpg"
            },
            {
                "id": 5,
                "name": "Small Meeting Room",
                "capacity": 5,
                "cost_per_unit": 1100,
                "max_unit": 6,
                "image": "/venues/small-meeting-room.jpg"
            }
        ]
    )
})

export default router;