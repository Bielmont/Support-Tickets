import {randomUUID} from "node:crypto"

export function create({ request, response }){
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

    return response.end(JSON.stringify(ticket))
}