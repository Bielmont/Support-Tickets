import { create } from "../controllers/ticktes/create.js"
import { index } from "../controllers/ticktes/index.js"
import { update } from "../controllers/ticktes/uptade.js"
import { updateStatus } from "../controllers/ticktes/updateStatus.js"
import { remove } from "../controllers/ticktes/remove.js"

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
        
    },
    {
        method: "PATCH",
        path: "/tickets/:id/close",
        controller: updateStatus,
        
    },
    {
        method: "DELETE",
        path: "/tickets/:id",
        controller: remove,
        
    }
]