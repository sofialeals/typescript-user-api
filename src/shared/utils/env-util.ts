export function getVariable(variableName:string): string {
    const value = process.env[variableName]
    if (!value) throw new Error(`A variável de ambiente ${variableName} não está definida.`)
    return value
}