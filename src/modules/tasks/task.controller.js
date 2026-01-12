import { Task } from "./task.model.js";
import { Project } from "../projects/project.model.js";
import { User } from "../users/users.model.js";
import { logTaskCreated, logTaskUpdated } from "../activities/activities.controller.js";

export const createTask = async (req, res) => {
    try {
        const { title, description, projectId, assignedTo, dueDate, priority } = req.body;
        const createdBy = req.user._id; // authenticated user
        const checkAssignedToId = await User.findById(assignedTo);
        if (!checkAssignedToId) {
            return  res.status(404).json({ message: 'Assigned user not found' });
        }

        const checkprojectId = await Project.findById(projectId);
        if (!checkprojectId) {
            return res.status(404).json({ message: 'Project not found' });
        }
        
        const task = await Task.create({
            title,
            description,
            project: projectId,
            assignedTo,
            dueDate,    
            priority,
            createdBy
        });

        await logTaskCreated({
          actor: createdBy,
          organization: checkprojectId.organization,
          project: projectId,
          task: task._id,
        });

        res.status(201).json({
            message: 'Task created successfully',
            task
        });
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
}


export const getProjectTasks = async (req, res) => {
    try {
        const projectId = req.params.projectId;          
        const tasks = await Task.find({ project: projectId, isDeleted: false });    
        res.status(200).json({
            message: 'Tasks fetched successfully',
            tasks 
        });
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }   
}



export const updateTask = async (req, res) => {
    try {
        const taskId = req.params.taskId;
        const { title, description, assignedTo, dueDate, priority } = req.body; 
        const updates = { title, description, assignedTo, dueDate, priority };
        const task = await Task.findByIdAndUpdate(
            taskId, 
            updates,
            { new: true }
        );
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }
        await logTaskUpdated({
          actor: req.user._id,
          organization: req.project.organization,
          project: task.project,
          task: task._id,
          changes: updates,
        });

        res.status(200).json({
            message: 'Task updated successfully',
            task
        }); 
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
}


export const updateTaskStatus = async (req, res) => {
    try{
        const taskId = req.params.taskId;
        const { status } = req.body;    
        const task = await Task.findByIdAndUpdate(
            taskId,     
            { status },
            { new: true }
        );
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }   
        res.status(200).json({
            message: 'Task status updated successfully',
            task
        }); 
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }   
}


export const deleteTask = async (req, res) => {
    try {
        const taskId = req.params.taskId;
        const task = await Task.findByIdAndUpdate(  
            taskId,
            { isDeleted: true, deletedAt: new Date() }, // soft delete
            { new: true }
        );
        if (!task) {
            return res.status(404).json({ message: 'Task not found' });
        }   
        res.status(200).json({
            message: 'Task deleted successfully',
            task
        }); 
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }   
}



// Additional task controller functions (e.g., comments) can be added here

export const addCommentToTask = async (req, res) => {
  try {
    const { taskId } = req.params;
    const { content } = req.body;
    const userId = req.user._id;

    if (!content?.trim()) {
      return res.status(400).json({ message: "Comment content is required" });
    }

    const task = req.task; // already loaded by validateTaskAccess

    const comment = {
      user: userId,
      content,
    };

    task.comments.push(comment);
    await task.save();

      await logCommentAdded({
      actor: userId,
      organization: req.project.organization,
      project: task.project,
      task: task._id,
      commentId: task.comments.at(-1)._id,
    });
    
    res.status(201).json({
      message: "Comment added successfully",
      comment: task.comments.at(-1),
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};

export const getTaskComments = async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId)
      .populate("comments.user", "name email");

    if (!task || task.isDeleted) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({
      message: "Comments fetched successfully",
      comments: task.comments.filter(c => !c.deletedAt),
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};


export const updateComment = async (req, res) => {
  try {
    const { content } = req.body;
    const task = req.task;
    const comment = req.comment; // set by checkCommentAccess

    if (!content?.trim()) {
      return res.status(400).json({ message: "Content cannot be empty" });
    }

    comment.content = content;
    comment.editedAt = new Date();

    await task.save();

    res.status(200).json({
      message: "Comment updated successfully",
      comment,
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};


export const deleteComment = async (req, res) => {
  try {
    const task = req.task;
    const comment = req.comment;
    const index = req.commentIndex;

    task.deletedComments.push({
      ...comment.toObject(),
      deletedAt: new Date(),
    });

    task.comments.splice(index, 1);
    await task.save();

    res.status(200).json({
      message: "Comment deleted successfully",
    });
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};


