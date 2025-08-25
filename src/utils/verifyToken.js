import { getItem } from "./mmkvStorage"


export default function verifyToken() {
    const token = getItem('token')
    return token
}