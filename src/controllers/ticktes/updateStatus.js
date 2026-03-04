export function updateStatus({request, response, database}) {
    const { id } = request.params
    const {solução} = request.body
    
    

    database.update("tickets", id, { status: "closed", solução })

    return response.end()
}