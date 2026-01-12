import { Organization } from '../modules/organizations/organization.model.js'

export const checkOrgAccess = (requiredRoles = []) => async (req, res, next) => {
  const orgId = req.params.orgId || req.body.organization // get orgId from params or body
  if (!orgId) {
    return res.status(400).json({ message: 'Organization ID is required' })
  }  

  const userId = req.user._id // authenticated user ID
  if(!userId){
    return res.status(401).json({ message: 'User not authenticated' })
  }


  const org = await Organization.findById(orgId)  // fetch organization
  if (!org) return res.status(404).json({ message: 'Organization not found' })

  const member = org.members.find(m => m.user.toString() === userId.toString()) // check membership
  if (!member) return res.status(403).json({ message: 'Access denied' })

  if (requiredRoles.length > 0 && !requiredRoles.includes(member.role)) {  // check role
    // if  there is a required role && the required role is not in the member role
    return res.status(403).json({ message: 'Insufficient role' })
  }

  req.organization = org  // attach organization to request
  req.memberRole = member.role      // attach member role to request
  next()
}
