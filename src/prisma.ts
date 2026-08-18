import { PrismaClient } from "@prisma/client";
// One client for the whole app => one connection pool (see the pooling lesson).
// Creating a new PrismaClient per request would exhaust the pool.
export const prisma = new PrismaClient();
