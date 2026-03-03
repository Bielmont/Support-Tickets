export function update({request, response, database}) {
    const {id} = request.params;
    const {equipamento, descrição} = request.body;

    return response.end()
}
