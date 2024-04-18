import { Learner, User as PrismaUser, UserPassword } from "@prisma/client";

export type User = PrismaUser & { learners: Learner[], passwords: UserPassword[] };
