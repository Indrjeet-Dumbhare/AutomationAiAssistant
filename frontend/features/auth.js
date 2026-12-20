import api from "./api.js";


export const login = async (token) => {
    try {

        const {data} = await api.post('/api/auth/login',{token})
        return data
    } catch (error) {
        console.log(error)
    }
}

export const logout = async () => {
    try {
        const {data} = api.post("/api/auth/logout")
        console.log(data)
        return data;
    } catch (error) {
        console.log(error)
    }
}

export const me = async ()=> {
    try {
        const {data} = api.get("/api/auth/me");
        console.log(data)
        return data;
    } catch (error) {
        console.log(error)
    }
    
}