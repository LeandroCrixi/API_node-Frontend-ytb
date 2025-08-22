import axios from 'axios'

const api = axios.create({
    baseURL: 'https://api-node-backend-ytb.onrender.com'
})

export default api