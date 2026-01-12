import { logActivity } from "./activities.service.js";

export const logTaskCreated = async ({ actor, organization, project, task }) => {
  await logActivity({
    actor,
    organization,
    project,
    task,
    action: "TASK_CREATED",
  });
};

export const logTaskUpdated = async ({
  actor,
  organization,
  project,
  task,
  changes,
}) => {
  await logActivity({
    actor,
    organization,
    project,
    task,
    action: "TASK_UPDATED",
    metadata: { changes },
  });
};

export const logCommentAdded = async ({
  actor,
  organization,
  project,
  task,
  commentId,
}) => {
  await logActivity({
    actor,
    organization,
    project,
    task,
    action: "COMMENT_ADDED",
    metadata: { commentId },
  });
};

export const logProjectCreated = async ({
  actor,
  organization,
  project,
}) => {
  await logActivity({
    actor,
    organization,
    project,
    action: "PROJECT_CREATED",
  });
};

export const logUserAssigned = async ({
  actor,
  organization,
  project,
  task,
  assigneeId,
}) => {
  await logActivity({
    actor,
    organization,
    project,
    task,
    action: "TASK_ASSIGNED",
    metadata: { assigneeId },
  });
};
