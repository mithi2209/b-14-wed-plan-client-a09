

import { MongoClient } from "mongodb";
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

import { jwt } from "better-auth/plugins";


const client = new MongoClient(process.env.MONGODB_URI as string);

const db = client.db("wed-plan-server");


export const auth = betterAuth({

  baseURL: process.env.BETTER_AUTH_URL,

  database: mongodbAdapter(db, {
    client,
  }),

    emailAndPassword: { 
      enabled: true, 
      
    },

    user: {
      additionalFields: {
        role: {
          type: "string",
          required: true,
          input: true,
        },
      },
    },


    socialProviders: {
      google: { 
        clientId: process.env.GOOGLE_CLIENT_ID as string, 
        clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
      }, 
    },


    // JWT plugin for communication with Express
    plugins: [
      jwt(),
    ],
   

});