const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "orders",
  brokers: ["localhost:9092"]
});

module.exports = kafka;