import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  role: text('role').notNull().default('viewer'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  studentName: text('student_name').notNull(),
  schoolName: text('school_name').notNull(),
  board: text('board').notNull(),
  standard: text('standard').notNull(),
  contactNumber: text('contact_number').notNull(),
  message: text('message'),
  serviceInterest: text('service_interest').notNull(),
  status: text('status').notNull().default('new'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const achievements = pgTable('achievements', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  academicYear: text('academic_year').notNull(),
  description: text('description').notNull(),
  imageDataUrl: text('image_data_url'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type InquiryRow = typeof inquiries.$inferSelect;
export type NewInquiryRow = typeof inquiries.$inferInsert;
export type AchievementRow = typeof achievements.$inferSelect;
export type NewAchievementRow = typeof achievements.$inferInsert;
