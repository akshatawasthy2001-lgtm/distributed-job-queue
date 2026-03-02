const express = require("express");
const { jobQueue, deadLetterQueue } = require("../queue/queueManager");

console.log("jobQueue:", jobQueue);
console.log("deadLetterQueue:", deadLetterQueue);

const { createBullBoard } = require("@bull-board/api");
const { BullMQAdapter } = require("@bull-board/api/bullMQAdapter");
const { ExpressAdapter } = require("@bull-board/express");

const app = express();
app.use(express.json());

/* -------------------- BULL BOARD SETUP -------------------- */
const serverAdapter = new ExpressAdapter();
serverAdapter.setBasePath("/admin/queues");

createBullBoard({
  queues: [
    new BullMQAdapter(jobQueue),
    new BullMQAdapter(deadLetterQueue),
  ],
  serverAdapter,
});

app.use("/admin/queues", serverAdapter.getRouter());
/* ----------------------------------------------------------- */

app.post("/add-job", async (req, res) => {
  const { type, payload, priority, delay } = req.body;

  try {
    const job = await jobQueue.add(type || "defaultJob", payload, {
      attempts: 5,
      backoff: {
        type: "exponential",
        delay: 2000,
      },
      priority: priority || 1,
      delay: delay || 0,
      removeOnComplete: true,
      removeOnFail: false,
    });

    res.json({
      message: "Job added successfully",
      jobId: job.id,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/", (req, res) => {
  res.send("🚀 Distributed Job Queue API Running");
});

app.listen(5000, () => {
  console.log("🚀 API running on port 5000");
  console.log("📊 Bull Board running at http://localhost:5000/admin/queues");
});