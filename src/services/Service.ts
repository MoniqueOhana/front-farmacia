import axios from "axios";

const api = axios.create({
    baseURL: 'https://farmacianest.onrender.com'
})

// eslint-disable-next-line @typescript-eslint/no-unsafe-function-type, @typescript-eslint/no-wrapper-object-types
export const cadastrarCategoria = async (url: string, dados: Object, setDados: Function) => {
    const resposta = await api.post(url, dados)
    setDados(resposta.data)
}