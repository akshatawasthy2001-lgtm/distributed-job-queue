const { Worker } = require("bullmq");
const IORedis = require("ioredis");
const { deadLetterQueue } = require("../queue/queueManager");

console.log("🚀 Worker started...");

const connection = new IORedis({
  host: "127.0.0.1",
  port: 6379,
  maxRetriesPerRequest: null,
});

connection.on("connect", () => {
  console.log("✅ Connected to Redis (Worker)");
});

connection.on("error", (err) => {
  console.error("❌ Redis error (Worker):", err);
});

const worker = new Worker(
  "jobQueue",
  async (job) => {
    console.log(`🚀 Job ${job.id} is now active`);
    console.log(`🔄 Processing job ${job.id}:`, job.data);

    // Simulate 30% random failure
    if (Math.random() < 0.3) {
      console.log(`⚠️ Simulated failure for job ${job.id}`);
      throw new Error("Random failure occurred");
    }

    // Simulate processing time
    await new Promise((resolve) => setTimeout(resolve, 3000));

    console.log(`✅ Completed job ${job.id}`);
    return { result: "Success" };
  },
  {
    connection,
    concurrency: 5,
  }
);

// When job completes
worker.on("completed", (job) => {
  console.log(`🎉 Job ${job.id} completed successfully`);
});

// When job fails
worker.on("failed", async (job, err) => {
  console.log(
    `❌ Job ${job.id} failed (Attempt ${job.attemptsMade}/${job.opts.attempts})`
  );

  // If all retries exhausted → move to DLQ
  if (job.attemptsMade >= job.opts.attempts) {
    console.log(`📦 Moving job ${job.id} to Dead Letter Queue`);

    await deadLetterQueue.add("failedJob", {
      originalJobId: job.id,
      data: job.data,
      error: err.message,
      failedAt: new Date().toISOString(),
    });
  }
});

worker.on("error", (err) => {
  console.error("❌ Worker error:", err);
});