import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DynamoDBDocumentClient,
  PutCommand,
  QueryCommand,
} from "@aws-sdk/lib-dynamodb";

const TABLE_NAME = process.env.DYNAMODB_TABLE_NAME ?? "CustomerActivityEvents";

const client = new DynamoDBClient({
  region: process.env.AWS_REGION ?? "us-east-1",
  credentials:
    process.env.AWS_ACCESS_KEY_ID && process.env.AWS_SECRET_ACCESS_KEY
      ? {
          accessKeyId: process.env.AWS_ACCESS_KEY_ID,
          secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        }
      : undefined,
});

const docClient = DynamoDBDocumentClient.from(client, {
  marshallOptions: { removeUndefinedValues: true },
});

export interface ActivityEvent {
  type: "QR_SCAN" | "CLAIM" | "POINTS_AWARDED" | "REVIEW_SUBMITTED";
  customerId: string;
  merchantId: string;
  transactionId?: string;
  points?: number;
  timestamp: string;
}

export async function putEvent(event: ActivityEvent): Promise<void> {
  const timestamp = event.timestamp ?? new Date().toISOString();
  await docClient.send(
    new PutCommand({
      TableName: TABLE_NAME,
      Item: {
        PK: `CUSTOMER#${event.customerId}`,
        SK: `EVENT#${timestamp}`,
        type: event.type,
        customerId: event.customerId,
        merchantId: event.merchantId,
        transactionId: event.transactionId,
        points: event.points,
        timestamp,
      },
    })
  );
}

export async function getCustomerTimeline(
  customerId: string
): Promise<ActivityEvent[]> {
  const result = await docClient.send(
    new QueryCommand({
      TableName: TABLE_NAME,
      KeyConditionExpression: "PK = :pk",
      ExpressionAttributeValues: { ":pk": `CUSTOMER#${customerId}` },
      ScanIndexForward: false, // newest first
    })
  );

  return (result.Items ?? []) as ActivityEvent[];
}
