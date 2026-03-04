export function updateStatus({request, response, database}) {
    const { id } = request.params
    const {solução} = request.body
    
    console.log(solução)

    database.update("tickets", id, { status: "closed", solução })

    return response.end()
}