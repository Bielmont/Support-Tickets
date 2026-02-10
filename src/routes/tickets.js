import { create } from "../controllers/ticktes/create.js"

export const tickets = [
    {
        method: "POST",
        path: "/tickets",
        controller: create,
        
    }
]