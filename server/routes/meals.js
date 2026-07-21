import express from "express";

const router = express.Router()

router.get("/meals", (req, res) => {
    return res.status(200).json(
        [
            {
                "id": 1,
                "name": "Breakfast",
                "cost_per_person": 50,
                "description": "Start your day with a fresh and delicious breakfast."
            },
            {
                "id": 2,
                "name": "High Tea",
                "cost_per_person": 25,
                "description": "Enjoy a delightful selection of tea, pastries, and light bites."
            },
            {
                "id": 3,
                "name": "Lunch",
                "cost_per_person": 65,
                "description": "Savor a satisfying lunch prepared with quality ingredients."
            },
            {
                "id": 4,
                "name": "Dinner",
                "cost_per_person": 70,
                "description": "End your day with an elegant and flavorful dining experience."
            }
        ]
    )
})

export default router;