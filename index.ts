import { Entity, Service } from 'electrodb';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';

const taskEntity = new Entity({
  model: { entity: 'task', service: 'myapp', version: '1' },
  attributes: { id: { type: 'string' } },
  indexes: {
    primary: { pk: { field: 'pk', composite: ['id'] } },
  },
});

// Two different DynamoDB clients (e.g., different regions or accounts)
const clientA = new DynamoDBClient({ region: 'us-east-1' });
const clientB = new DynamoDBClient({ region: 'eu-west-1' });

const entities = {
  task: taskEntity,
};

const serviceA = new Service(entities, { client: clientA });
const serviceB = new Service(entities, { client: clientB });

// Expected: serviceA uses clientA, serviceB uses clientB
// Actual: Both services use clientB
console.log(
  serviceA.entities.task.client ===
    serviceB.entities.task.client,
); // true (unexpected)
