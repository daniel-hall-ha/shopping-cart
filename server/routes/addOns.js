import express from "express";

const router = express.Router()

router.get("/add-ons", (req, res) => {
    return res.status(200).json(
        [
            {
                "id": 1,
                "name": "Microphone",
                "cost_per_unit": 100,
                "max_unit": 10,
                "image": "/add-ons/microphone.jpg"
            },
            {
                "id": 2,
                "name": "Projector",
                "cost_per_unit": 500,
                "max_unit": 5,
                "image": "/add-ons/projector.jpg"
            },
            {
                "id": 3,
                "name": "Signboard",
                "cost_per_unit": 50,
                "max_unit": 20,
                "image": "/add-ons/signboard.jpg"
            },
            {
                "id": 4,
                "name": "Soundbox",
                "cost_per_unit": 300,
                "max_unit": 8,
                "image": "/add-ons/soundbox.jpg"
            },
            {
                "id": 5,
                "name": "Whiteboard",
                "cost_per_unit": 150,
                "max_unit": 6,
                "image": "/add-ons/whiteboard.png"
            }
        ]
    )
})

export default router;