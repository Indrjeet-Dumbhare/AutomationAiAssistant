import Agent from "../models/agent.model.js";

//create,get,id,delete
export const createAgent = async (req,res) => {
    try {
        const {name,knowledgeBase,instructions,tools} = req.body;
        const userId = req.user?._id
        if(!name|| !knowledgeBase|| !instructions|| !tools || !userId) {
            return res.status(400).json({message:"send all details"})
        }

        const agent = await Agent.create(
            {
               name,knowledgeBase,instructions,tools,userId
            }
        )

        return res.status(201).json(agent)
    } catch (error) {
        return res.status(500).json({message: `create agent error: ${error}`})
    }
}

export const getAllAgents = async (req,res) => {
    try {
        
        const userId = req.user?._id
        
        const agents = await Agent.find({
            userId
        })
        return res.status(200).json(agents)
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: `get all agents error: ${error}`})
    }
}

export const getAgentById = async (req, res) => {
    try {
        const userId = req.user?._id;
        const agentId = req.params.id;

        const agent = await Agent.findOne({
            _id: agentId,
            userId: userId
        });

        if (!agent) {
            return res.status(404).json({
                message: "Agent not found"
            });
        }

        return res.status(200).json(agent);

    } catch (error) {
        return res.status(500).json({
            message: `Get agent error: ${error.message}`
        });
    }
};

export const deleteAgentById = async (req,res) => {
    try {
        const userId = req.user?._id;
        const agentId = req.params.id;

        const agent = await Agent.findByIdAndDelete({
            _id: agentId,
            userId: userId
        })
        
        if (!agent) {
            return res.status(404).json({
                message: "Agent not found"
            });
        }

        return res.status(200).json({
            message: "Agent deleted successfully"
        });

    } catch (error) {
        console.error("Delete Agent Error:", error);
        return res.status(500).json({message: `delete agent error: ${error}`})
    }
}

