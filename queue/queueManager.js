const { Queue } = require("bullmq");
const IORedis = require("ioredis");

const connection = new IORedis({
  host: "127.0.0.1",
  port: 6379,
});

const jobQueue = new Queue("jobQueue", { connection });
const deadLetterQueue = new Queue("deadLetterQueue", { connection });

module.exports = {
  jobQueue,
  deadLetterQueue,
};