import { Organization } from "./organization.model.js";
import mongoose from 'mongoose'

export const createOrganization = async (req, res) => {
    try {
        const { name } = req.body
        const ownerId = new mongoose.Types.ObjectId(req.user._id) // Mongoose ObjectId

        const org = await Organization.create({
            name,
            owner: ownerId,
            members: [
                {
                    user: ownerId,
                    role: 'Owner'
                }
            ]
        })

        res.status(201).json(org)
    } catch (err) {
        console.error(err)
        res.status(400).json({ message: err.message })
    }
}


// get organizations for the authenticated user
export const getOrganizations = async (req, res) => {
    const userId = req.user._id;

    const organizations = await Organization.find({ 'members.user': userId });

    res.status(200).json({
        message: 'Organizations fetched successfully',  
        organizations
    });
}   


export const addMemberToOrganization = async (req, res) => {
    try {
        const orgId = req.params.orgId;
        const { userId, role } = req.body;  
        const org = await Organization.findById(orgId);
        if (!org) {
            return res.status(404).json({ message: 'Organization not found' });
        }
        const isMember = org.members.some(m => m.user.toString() === userId);
        if (isMember) {
            return res.status(400).json({ message: 'User is already a member of the organization' });
        }   
        org.members.push({ user: userId, role });
        await org.save();

        res.status(200).json({
            message: 'Member added successfully',
            organization: org
        });
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }   
}

export const getOrganizationMembers = async (req, res) => {
    try {
        const orgId = req.params.orgId; 
        const org = await Organization.findById(orgId).populate('members.user', 'name email');
        if (!org) {
            return res.status(404).json({ message: 'Organization not found' });
        }
        res.status(200).json({
            message: 'Members fetched successfully',
            members: org.members
        });
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }   
}

export const removeMemberFromOrganization = async (req, res) => {
    try {
        const orgId = req.params.orgId; 
        const memberId = req.params.memberId; 
        const org = await Organization.findById(orgId);
        if (!org) {
            return res.status(404).json({ message: 'Organization not found' });
        }   
        const memberIndex = org.members.findIndex(m => m.user.toString() === memberId);
        if (memberIndex === -1) {
            return res.status(404).json({ message: 'Member not found in organization' });
        }
        const [removedMember] = org.members.splice(memberIndex, 1);
        org.deletedMembers.push(removedMember);
        await org.save();

        res.status(200).json({
            message: 'Member removed successfully',
            organization: org
        });
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }   
}

export const changeMemberRole = async (req, res) => {
    try {
        const orgId = req.params.orgId; 
        const memberId = req.params.memberId; 
        const { role } = req.body;  
        const org = await Organization.findById(orgId);
        if (!org) {
            return res.status(404).json({ message: 'Organization not found' });
        }
        const member = org.members.find(m => m.user.toString() === memberId);
        if (!member) {
            return res.status(404).json({ message: 'Member not found in organization' });
        }   
        member.role = role;
        await org.save();
        res.status(200).json({
            message: 'Member role updated successfully',
            organization: org
        });
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }   
}

export const getDeletedMembers = async (req, res) => {
    try {
        const orgId = req.params.orgId;
        const org = await Organization.findById(orgId).populate('deletedMembers.user', 'name email');
        if (!org) {
            return res.status(404).json({ message: 'Organization not found' });
        }
        res.status(200).json({
            message: 'Deleted members fetched successfully',
            deletedMembers: org.deletedMembers
        });
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }   
}   
