// logActivity() function

//  Enum safety for action

//  Graceful failure (activity failure should NOT break main action)

//  Plug it into:

// task creation

// task status update

// comment add/delete


import { Activity } from "./activities.model.js";

export const logActivity = async ({
  actor,
  organization,
  project = null,
  task = null,
  type,
  metadata = {},
}) => {
  try {
    if (!actor || !organization || !type) {
      throw new Error("Missing required activity fields");
    }

    await Activity.create({
      actor,
      organization,
      project,
      task,
      type,
      metadata,
    });
  } catch (error) {
    console.error("Failed to log activity:", error.message);
  }
};


