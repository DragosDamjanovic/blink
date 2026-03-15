import { relations } from "drizzle-orm";
import {
  pgTable,
  uuid,
  text,
  integer,
  timestamp,
  index,
  pgEnum,
} from "drizzle-orm/pg-core";
import { user } from "./auth";

export const transactionTypeEnum = pgEnum("transaction_type", [
  "EARN",
  "SPEND",
]);
export const transactionSourceEnum = pgEnum("transaction_source", [
  "HABIT",
  "SCREEN_TIME",
  "FOCUS_SESSION",
  "BONUS",
]);

export const pointTransactions = pgTable(
  "point_transactions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    amount: integer("amount").notNull(),
    type: transactionTypeEnum("type").notNull(),
    source: transactionSourceEnum("source").notNull(),
    referenceId: uuid("reference_id"),
    balanceAfter: integer("balance_after").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
  },
  (table) => [
    index("point_transactions_userId_createdAt_idx").on(
      table.userId,
      table.createdAt,
    ),
  ],
);

export const pointTransactionsRelations = relations(
  pointTransactions,
  ({ one }) => ({
    user: one(user, {
      fields: [pointTransactions.userId],
      references: [user.id],
    }),
  }),
);
