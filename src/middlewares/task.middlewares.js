import { Task } from "../modules/tasks/task.model.js";

export const validateTaskAccess = (permissions = []) => {
  return async (req, res, next) => {
    try {
      const { taskId, projectId } = req.params;
      const userId = req.user._id;
      const memberRole = req.memberRole; // set by checkProjectAccess

      if (!taskId) {
        return res.status(400).json({ message: "Task ID is required" });
      }

      // Fetch task
      const task = await Task.findById(taskId);

      if (!task || task.isDeleted) {
        return res.status(404).json({ message: "Task not found" });
      }

      // Ensure task belongs to the current project
      if (task.project.toString() !== projectId) {
        return res
          .status(400)
          .json({ message: "Task does not belong to this project" });
      }

      // Role checks
      const isOwnerOrAdmin =
        memberRole === "Owner" || memberRole === "Admin";

      const isCreator =
        task.createdBy.toString() === userId.toString();

      const isAssignee =
        task.assignedTo &&
        task.assignedTo.toString() === userId.toString();

      /**
       * PERMISSION RULES
       */

      // EDIT task (title, description, etc.)
      if (permissions.includes("edit")) {
        if (!isOwnerOrAdmin && !isCreator) {
          return res.status(403).json({
            message: "You do not have permission to edit this task",
          });
        }
      }

      // UPDATE STATUS
      if (permissions.includes("status")) {
        if (!isOwnerOrAdmin && !isAssignee) {
          return res.status(403).json({
            message: "You do not have permission to update task status",
          });
        }
      }

      // DELETE task
      if (permissions.includes("delete")) {
        if (!isOwnerOrAdmin) {
          return res.status(403).json({
            message: "You do not have permission to delete this task",
          });
        }
      }

      // Attach task to request for controller usage
      req.task = task;

      next();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  };
};


export const checkCommentAccess = (permissions = []) => {
  return async (req, res, next) => {
    try {
      const { taskId, projectId, commentId } = req.params;
      const userId = req.user._id;
      const memberRole = req.memberRole; // Owner | Admin | Member

      const task = req.task; // set by validateTaskAccess

      if (!commentId) {
        return res.status(400).json({ message: "Comment ID is required" });
      }

      // Find comment inside task
      const comment = task.comments.find(
        (c) => c._id.toString() === commentId
      );

      if (!comment) {
        return res.status(404).json({ message: "Comment not found" });
      }

      const isOwnerOrAdmin =
        memberRole === "Owner" || memberRole === "Admin";

      const isAuthor =
        comment.user.toString() === userId.toString();

      /**
       * EDIT permission
       */
      if (permissions.includes("edit")) {
        if (!isOwnerOrAdmin && !isAuthor) {
          return res.status(403).json({
            message: "You do not have permission to edit this comment",
          });
        }
      }

      /**
       * DELETE permission
       */
      if (permissions.includes("delete")) {
        if (!isOwnerOrAdmin && !isAuthor) {
          return res.status(403).json({
            message: "You do not have permission to delete this comment",
          });
        }
      }

      // Attach for controller
      req.comment = comment;
      req.commentIndex = task.comments.findIndex(
        (c) => c._id.toString() === commentId
      );

      next();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Server error" });
    }
  };
};


