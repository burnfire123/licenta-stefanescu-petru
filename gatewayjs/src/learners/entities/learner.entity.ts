import { Learner as PrismaLearner, User } from "@prisma/client";

export type Learner = PrismaLearner & { user: User };