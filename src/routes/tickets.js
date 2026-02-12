import { create } from "../controllers/ticktes/create.js"
import { index } from "../controllers/ticktes/index.js"
import { update } from "../controllers/ticktes/uptade.js"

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
        
    },
    {
        method: "PUT",
        path: "/tickets/:id",
        controller: update,
        
    }
]