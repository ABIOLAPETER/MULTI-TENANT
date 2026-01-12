import mongoose from 'mongoose'

const memberSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    role: { type: String, enum: ['Owner', 'Admin', 'Member'], default: 'Member' }
  },
  { _id: false } // optional: prevents Mongoose from creating _id for each member
)

const organizationSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    members: { type: [memberSchema], default: [] }, // <-- THIS IS CRUCIAL
    deletedMembers: { type: [memberSchema], default: [] }
  },
  { timestamps: true }
)

export const Organization = mongoose.model('Organization', organizationSchema)



