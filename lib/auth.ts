import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";


const mongoUri = process.env.MONGODB_URI ?? "mongodb://localhost:27017";
const mongoDbName = process.env.MONGODB_DB ?? "hireloopdb";

const client = new MongoClient(mongoUri);
const db = client.db(mongoDbName);

export const auth = betterAuth({
    
    emailAndPassword: {
        enabled: true,
    },
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        },
    },
    database: mongodbAdapter(db, {
        client,
    }),
});