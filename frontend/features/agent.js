import api from "./api.js";

export const createAgent = async ( {name,knowledgeBase,instructions,tools}) => {
    try {
        const data = await api.post('/api/agent/',{name,knowledgeBase,instructions,tools})
        
        return data
    } catch (error) {
        console.log(error)
    }
}

export const getAllAgents = async () => {
    try {
        const data = await api.get('/api/agent/all')
        console.log(data)   
        return data;
    } catch (error) {
        console.log(error)
    }
}

export const getAgentById = async (id) => {
    try {
        const data = await api.post(`/api/agent/${id}`)
        return data;
    } catch (error) {
        console.log(error)
    }
}

export const deleteAgentById = async (id) => {
    try {
        const data = await api.delete(`/api/agent/${id}`)
        return data;  
    } catch (error) {
        console.log(error)
        throw error;
    }
}