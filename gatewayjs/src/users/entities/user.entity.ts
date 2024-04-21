import { Learner, User as PrismaUser, UserPassword, UserRole } from "@prisma/client";

export type User = PrismaUser & { learners: Learner[], passwords: UserPassword[], roleAssignments: UserRole[] };
