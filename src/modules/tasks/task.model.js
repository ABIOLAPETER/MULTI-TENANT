import mongoose from 'mongoose'

const commentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    content: { type: String, required: true },
    createdAt: { type: Date, default: Date.now },
    deletedAt: { type: Date, default: null },
    // organization: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true },
    editedAt: { type: Date, default: null } // timestamp for edits
  }
)

const taskSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // optional
    status: { type: String, enum: ['Open','In Progress','Completed'], default: 'Open' },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    dueDate: { type: Date, default: null },
    priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },   // optional
    isDeleted: { type: Boolean, default: false }, // soft delete
    deletedAt: { type: Date, default: null }, // timestamp for deletion
    comments: { type: [commentSchema], default: [] }, // array of comments
    deletedComments: { type: [commentSchema], default: [] } // array of deleted comments
  },
  { timestamps: true }
)

export const Task = mongoose.model('Task', taskSchema)
