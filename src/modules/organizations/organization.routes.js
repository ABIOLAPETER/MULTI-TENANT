import {Router} from "express";

import {protect} from '../../middlewares/auth.middlewares.js';


import {createOrganization, getOrganizations, addMemberToOrganization, changeMemberRole, getDeletedMembers, getOrganizationMembers, removeMemberFromOrganization} from './organization.controller.js';

import {checkOrgAccess} from "../../middlewares/org.middlewares.js";
const router = Router();

router.post('/', protect, checkOrgAccess(), createOrganization);
router.get('/', protect,  getOrganizations);
router.post('/:orgId/members', protect, checkOrgAccess(['Owner', 'Admin']), addMemberToOrganization);
router.patch('/:orgId/members/:memberId/role', protect, checkOrgAccess(['Owner', 'Admin']), changeMemberRole);
router.get('/:orgId/members/deleted', protect, checkOrgAccess(['Owner', 'Admin']), getDeletedMembers);
router.get('/:orgId/members', protect, checkOrgAccess(), getOrganizationMembers);
router.delete('/:orgId/members/:memberId', protect, checkOrgAccess(['Owner', 'Admin']), removeMemberFromOrganization);

export default router;