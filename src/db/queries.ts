import { and, desc, eq, gte, sql } from 'drizzle-orm';
import { db } from './index.ts';
import {
  achievements,
  inquiries,
  users,
  type AchievementRow,
  type InquiryRow,
} from './schema.ts';
import type { ValidatedInquiry } from '../lib/validation.ts';

export async function syncAdminUser(uid: string, email: string) {
  try {
    const result = await db
      .insert(users)
      .values({ uid, email, role: 'admin' })
      .onConflictDoUpdate({
        target: users.uid,
        set: { email, role: 'admin' },
      })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Database user sync failed:', error);
    throw new Error('Unable to verify administrator profile right now.', {
      cause: error,
    });
  }
}

export async function hasRecentDuplicateInquiry(
  contactNumber: string,
  studentName: string,
): Promise<boolean> {
  try {
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);
    const matches = await db
      .select({ id: inquiries.id })
      .from(inquiries)
      .where(
        and(
          eq(inquiries.contactNumber, contactNumber),
          sql`LOWER(TRIM(${inquiries.studentName})) = LOWER(TRIM(${studentName}))`,
          gte(inquiries.createdAt, tenMinutesAgo),
        ),
      )
      .limit(1);

    return matches.length > 0;
  } catch (error) {
    console.error('Duplicate inquiry check failed:', error);
    throw new Error('Unable to process inquiry right now. Please try again shortly.', {
      cause: error,
    });
  }
}

export async function createInquiry(data: ValidatedInquiry): Promise<{
  id: number;
  createdAt: Date;
}> {
  try {
    const inserted = await db
      .insert(inquiries)
      .values({
        studentName: data.studentName,
        schoolName: data.schoolName,
        board: data.board,
        standard: data.standard,
        contactNumber: data.contactNumber,
        message: data.message ? data.message : null,
        serviceInterest: data.serviceInterest,
        status: 'new',
      })
      .returning({
        id: inquiries.id,
        createdAt: inquiries.createdAt,
      });

    if (!inserted[0]) {
      throw new Error('Inquiry insert did not return a confirmation record.');
    }
    return inserted[0];
  } catch (error) {
    console.error('Inquiry database insertion failed:', error);
    throw new Error('We could not save your inquiry right now. Please try again or call +91 79903 30033.', {
      cause: error,
    });
  }
}

export async function listInquiries(): Promise<InquiryRow[]> {
  try {
    return await db
      .select()
      .from(inquiries)
      .orderBy(desc(inquiries.createdAt))
      .limit(200);
  } catch (error) {
    console.error('Listing inquiries failed:', error);
    throw new Error('Unable to load inquiries right now.', { cause: error });
  }
}

export async function updateInquiryStatus(
  id: number,
  status: string,
): Promise<InquiryRow | null> {
  try {
    const updated = await db
      .update(inquiries)
      .set({ status })
      .where(eq(inquiries.id, id))
      .returning();
    return updated[0] ?? null;
  } catch (error) {
    console.error('Updating inquiry status failed:', error);
    throw new Error('Unable to update inquiry status right now.', {
      cause: error,
    });
  }
}

export async function listAchievements(): Promise<AchievementRow[]> {
  try {
    return await db
      .select()
      .from(achievements)
      .orderBy(desc(achievements.createdAt))
      .limit(50);
  } catch (error) {
    console.error('Listing achievements failed:', error);
    throw new Error('Unable to load achievement gallery right now.', {
      cause: error,
    });
  }
}

export async function createAchievement(data: {
  title: string;
  category: string;
  academicYear: string;
  description: string;
  imageDataUrl?: string;
}): Promise<AchievementRow> {
  try {
    const inserted = await db
      .insert(achievements)
      .values({
        title: data.title,
        category: data.category,
        academicYear: data.academicYear,
        description: data.description,
        imageDataUrl: data.imageDataUrl ? data.imageDataUrl : null,
      })
      .returning();
    if (!inserted[0]) {
      throw new Error('Achievement insert returned empty.');
    }
    return inserted[0];
  } catch (error) {
    console.error('Creating achievement failed:', error);
    throw new Error('Unable to save achievement item right now.', {
      cause: error,
    });
  }
}

export async function deleteAchievement(id: number): Promise<boolean> {
  try {
    const deleted = await db
      .delete(achievements)
      .where(eq(achievements.id, id))
      .returning({ id: achievements.id });
    return deleted.length > 0;
  } catch (error) {
    console.error('Deleting achievement failed:', error);
    throw new Error('Unable to remove achievement item right now.', {
      cause: error,
    });
  }
}
