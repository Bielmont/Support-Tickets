import { create } from "../controllers/ticktes/create.js"
import { index } from "../controllers/ticktes/index.js"

export const tickets = [
    {
        method: "POST",
        path: "/tickets",
        controller: create,
        
    },
    {
        method: "GET",
        path: "/tickets",
        controller: index,
        
    }
]