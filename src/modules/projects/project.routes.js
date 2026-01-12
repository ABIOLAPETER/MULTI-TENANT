import express from "express";
import { protect } from "../../middlewares/auth.middlewares.js";
import { checkOrgAccess } from "../../middlewares/org.middlewares.js";
import {createProject, getOrgProjects} from "./project.controller.js";

const router = express.Router();


router.post('/organizations/:orgId/projects', protect, checkOrgAccess(['Owner', 'Admin']), createProject);

router.get('/organizations/:orgId/projects', protect, checkOrgAccess(), getOrgProjects);


export default router;

