import axios from "axios"
const baseUrl = "http://localhost:8000/books/"

export const getCategories = async () => {
    const response = await axios.get(baseUrl+"categories")
    return response
}

export const getBooksByCateg = async ({queryKey}) => {
    const trimmed = +queryKey[1]
    const response = await axios.get(baseUrl+"categ/"+trimmed)
    return response
}

export const getBooksByTitle = async ({queryKey}) => {
    const response = await axios.get(baseUrl+"title/"+queryKey[1])
    return response
}

export const getAllBooks = async () => {
    const response = await axios.get(baseUrl)
    return response
}