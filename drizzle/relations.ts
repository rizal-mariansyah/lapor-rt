import { relations } from "drizzle-orm/relations";
import { users, reports } from "./schema";

export const reportsRelations = relations(reports, ({one}) => ({
	user: one(users, {
		fields: [reports.userId],
		references: [users.id]
	}),
}));

export const usersRelations = relations(users, ({many}) => ({
	reports: many(reports),
}));