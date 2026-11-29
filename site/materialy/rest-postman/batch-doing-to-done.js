// Batch operation without a CSV file: move tasks from "doing" to "done".
// Paste into the Post-response tab of "Batch / Run batch" and click Send.
//
// Uses requests stored in this collection (pm.execution.runRequest), so auth,
// headers and URLs live in one place. Postman allows max 10 runRequest calls
// per script, so each Send processes one chunk and remembers where it stopped.
// Send again until the Console says "Batch complete".

const TASK_IDS = [101, 102, 103, 104, 105, 106, 107];
const DRY_RUN = true; // first run: only report what would change

// Right sidebar > Info > Copy request ID (IDs change after import)
const GET_TASK = "PASTE-REQUEST-ID-OF: Batch / Get task";
const FINISH_TASK = "PASTE-REQUEST-ID-OF: Batch / Finish task";

const MAX_CALLS_PER_SCRIPT = 10;
const CALLS_PER_TASK = 2; // GET + PATCH
const CHUNK_SIZE = Math.floor(MAX_CALLS_PER_SCRIPT / CALLS_PER_TASK);

if (typeof pm.execution.runRequest !== "function") {
  console.warn("pm.execution.runRequest is not available here (Newman, VS Code). Run it in the Postman app.");
} else {
  const start = Number(pm.collectionVariables.get("batchCursor") || 0);
  const chunk = TASK_IDS.slice(start, start + CHUNK_SIZE);
  const report = { finished: [], skipped: [], failed: [] };

  for (const id of chunk) {
    try {
      const task = await pm.execution.runRequest(GET_TASK, { variables: { taskId: id } });
      if (!task || task.code !== 200) {
        report.failed.push(`${id}: GET ${task ? task.code : "skipped"}`);
        continue;
      }

      const status = task.json().status;
      if (status !== "doing") {
        report.skipped.push(`${id}: ${status}`);
        continue;
      }

      if (DRY_RUN) {
        report.finished.push(`${id}: would be done`);
        continue;
      }

      const updated = await pm.execution.runRequest(FINISH_TASK, { variables: { taskId: id } });
      if (updated && updated.code === 200 && updated.json().status === "done") {
        report.finished.push(`${id}: done`);
      } else {
        report.failed.push(`${id}: PATCH ${updated ? updated.code : "skipped"}`);
      }
    } catch (error) {
      report.failed.push(`${id}: ${error.message}`);
    }
  }

  const next = start + chunk.length;
  console.log(`Tasks ${start + 1}-${next} of ${TASK_IDS.length}`, report);

  pm.test(`Chunk ${start + 1}-${next}: no failures`, () => {
    pm.expect(report.failed).to.be.empty;
  });

  if (next < TASK_IDS.length) {
    pm.collectionVariables.set("batchCursor", next);
    console.log(`Send again to process the next ${Math.min(CHUNK_SIZE, TASK_IDS.length - next)} tasks.`);
  } else {
    pm.collectionVariables.unset("batchCursor");
    console.log(DRY_RUN ? "Batch complete (dry run). Set DRY_RUN = false and run again." : "Batch complete.");
  }
}
