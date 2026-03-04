export function update({request, response, database}) {
    const {id} = request.params;
    const {equipamento, descrição} = request.body;

    database.update("tickets", id, {
        equipamento,
        descrição,
        updated_at: new Date()
    })

    return response.end()
}
