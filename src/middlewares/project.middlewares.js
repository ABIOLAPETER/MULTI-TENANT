import { Project } from "../modules/projects/project.model.js";

export const checkProjectAccess = (requiredRoles = []) => {
  return async (req, res, next) => {
    try {
      const projectId = req.params.projectId;
      const userId = req.user._id;  
        if (!projectId) {
        return res.status(400).json({ message: 'Project ID is required' });
      }
        const project = await Project.findById(projectId).populate('organization');
        if (!project) {
        return res.status(404).json({ message: 'Project not found' });
        }
        const org = project.organization;
        const member = org.members.find(m => m.user.toString() === userId.toString());
        if (!member) {
        return res.status(403).json({ message: 'Access denied' });
        }
        if (requiredRoles.length > 0 && !requiredRoles.includes(member.role)) {
        return res.status(403).json({ message: 'Insufficient role' });
        }
        req.project = project;
        req.organization = org;
        req.memberRole = member.role;
        next();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: 'Server error' });
    }       
};
}


    