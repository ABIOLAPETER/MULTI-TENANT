import {Project} from './project.model.js';


export const createProject = async (req, res) => {
    try {
        const { name, description } = req.body;
        const orgId = req.organization._id; // from org middleware
        const createdBy = req.user._id; // authenticated user
        const project = await Project.create({
            name,
            description,
            organization: orgId,
            createdBy
        }); 
        await logProjectCreated({
            actor: createdBy,   
            organization: orgId,
            project: project._id,
        });
        
        res.status(201).json({
            message: 'Project created successfully',
            project
        });
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
}


export const getOrgProjects = async (req, res) => {
    try {
        const orgId = req.organization._id; // from org middleware          
        const projects = await Project.find({ organization: orgId });

        res.status(200).json({ 
            message: 'Projects fetched successfully',
            projects 
        });
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
}



