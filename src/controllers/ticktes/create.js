import {randomUUID} from "node:crypto"

export function create({ request, response, database }){
const {equipamento, descrição, usuario} = request.body

        const ticket = {
            id: randomUUID(),
            equipamento,
            descrição,
            usuario,
            status: "aberto",
            created_at: new Date(),
            update_at: new Date()
        }

        database.insert("tickets", ticket)


    return response.writeHead(201).end(JSON.stringify(ticket))
}