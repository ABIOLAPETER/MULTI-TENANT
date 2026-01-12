import { Router } from "express";
import { protect } from '../../middlewares/auth.middlewares.js';
import {
    createTask,
    getProjectTasks, 
    deleteTask, 
    updateTaskStatus, 
    updateTask, 
    addCommentToTask,
    getTaskComments,
    updateComment,
    deleteComment
} from "./task.controller.js";
import { checkProjectAccess } from "../../middlewares/project.middlewares.js";
import { validateTaskAccess, checkCommentAccess } from "../../middlewares/task.middlewares.js";
const router = Router();

router.post('/projects/:projectId/tasks',
    protect,
    checkProjectAccess(['Owner', 'Admin', 'Member']),
    createTask
);

router.get('/projects/:projectId/tasks',
    protect,
    checkProjectAccess(),
    getProjectTasks
);

router.patch(
  "/projects/:projectId/tasks/:taskId",
  protect,
  checkProjectAccess(["Owner", "Admin", "Member"]),
  validateTaskAccess(["edit"]),
  updateTask
);

router.patch(
  "/projects/:projectId/tasks/:taskId/status",
  protect,
  checkProjectAccess(),
  validateTaskAccess(["status"]),
  updateTaskStatus
);

router.delete(
  "/projects/:projectId/tasks/:taskId",
  protect,
  checkProjectAccess(["Owner", "Admin"]),
  validateTaskAccess(["delete"]),
  deleteTask
);

// Additional task routes (e.g., comments) can be added here

// POST   /projects/:projectId/tasks/:taskId/comments
// GET    /projects/:projectId/tasks/:taskId/comments
// PATCH  /projects/:projectId/tasks/:taskId/comments/:commentId
// DELETE /projects/:projectId/tasks/:taskId/comments/:commentId

router.post(
  "/projects/:projectId/tasks/:taskId/comments",
  protect,  
    checkProjectAccess(["Owner", "Admin", "Member"]),
    validateTaskAccess(["comment"]),
    addCommentToTask
);

router.get(
  "/projects/:projectId/tasks/:taskId/comments",
  protect,
    checkProjectAccess(),
    validateTaskAccess([]),
    getTaskComments
);

router.patch(
  "/projects/:projectId/tasks/:taskId/comments/:commentId",
  protect,
    checkProjectAccess(["Owner", "Admin", "Member"]),
    validateTaskAccess([]),
    checkCommentAccess(["edit"]),
    updateComment
);  

router.delete(
  "/projects/:projectId/tasks/:taskId/comments/:commentId",
  protect,
    checkProjectAccess(["Owner", "Admin", "Member"]),
    validateTaskAccess([]),
    checkCommentAccess(["delete"]),
    deleteComment
);



export default router;