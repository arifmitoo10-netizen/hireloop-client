import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";


const mongoUri = process.env.MONGODB_URI ?? "mongodb://localhost:27017";
const mongoDbName = process.env.MONGODB_DB ?? "hireloopdb";

const client = new MongoClient(mongoUri);
const db = client.db(mongoDbName);

const googleClientId = process.env.GOOGLE_CLIENT_ID;
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET;

// Google sign-in is only enabled once both credentials are configured.
const socialProviders =
    googleClientId && googleClientSecret
        ? {
              google: {
                  clientId: googleClientId,
                  clientSecret: googleClientSecret,
              },
          }
        : {};

export const auth = betterAuth({
    emailAndPassword: {
        enabled: true,
    },
    socialProviders,
    database: mongodbAdapter(db, {
        client,
    }),
});