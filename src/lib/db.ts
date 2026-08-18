import { PrismaClient } from "@/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import Database from "better-sqlite3";

const globalForPrisma = globalThis as unknown as {
	prisma: PrismaClient | undefined;
	initializedDb?: boolean;
};

function getPrismaClient(): PrismaClient {
	const dbUrl = process.env.DATABASE_URL || "file:./db/custom.db";
	const isPostgres = dbUrl.startsWith("postgres://") || dbUrl.startsWith("postgresql://");

	if (isPostgres) {
		return new PrismaClient();
	}

	// SQLite Fallback
	if (!globalForPrisma.initializedDb) {
		try {
			const rawDb = new Database("./db/custom.db");
			rawDb.exec(`
				CREATE TABLE IF NOT EXISTS "MedicalInquiry" (
					"id" TEXT PRIMARY KEY,
					"referenceNumber" TEXT UNIQUE NOT NULL,
					"patientName" TEXT NOT NULL,
					"email" TEXT NOT NULL,
					"phone" TEXT NOT NULL,
					"whatsapp" TEXT NOT NULL,
					"country" TEXT NOT NULL,
					"city" TEXT,
					"age" INTEGER NOT NULL,
					"gender" TEXT NOT NULL,
					"treatmentId" TEXT,
					"treatmentName" TEXT NOT NULL,
					"treatmentOther" TEXT,
					"diagnosis" TEXT NOT NULL,
					"medicalHistory" TEXT,
					"currentCondition" TEXT,
					"preferredHospitalId" TEXT,
					"preferredHospitalName" TEXT,
					"preferredCity" TEXT,
					"travelTimeline" TEXT,
					"additionalNotes" TEXT,
					"status" TEXT NOT NULL DEFAULT 'New',
					"assignedTo" TEXT,
					"staffNotes" TEXT,
					"nextFollowUpAt" DATETIME,
					"createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
					"updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
				);

				CREATE TABLE IF NOT EXISTS "MedicalReport" (
					"id" TEXT PRIMARY KEY,
					"inquiryId" TEXT NOT NULL,
					"fileName" TEXT NOT NULL,
					"storagePath" TEXT NOT NULL,
					"fileType" TEXT NOT NULL,
					"fileSize" INTEGER NOT NULL,
					"createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
					"updatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
					FOREIGN KEY ("inquiryId") REFERENCES "MedicalInquiry"("id") ON DELETE CASCADE
				);
			`);
			globalForPrisma.initializedDb = true;
		} catch (err) {
			console.warn("SQLite initialization note:", err);
		}
	}

	const adapter = new PrismaBetterSqlite3({
		url: dbUrl,
	});

	return new PrismaClient({ adapter });
}

export const db = globalForPrisma.prisma ?? getPrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
