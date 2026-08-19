import { supabase } from './supabase';
import path from 'path';

// Local SQLite fallback in case Supabase table is empty or offline (lazy loaded)
let sqliteInstance: any = null;
function getSqliteDb(): any {
  if (!sqliteInstance) {
    try {
      const Database = require('better-sqlite3');
      const dbPath = path.resolve(process.cwd(), 'db/custom.db');
      sqliteInstance = new Database(dbPath);
    } catch (err) {
      console.warn('SQLite fallback unavailable in this runtime:', err);
      return null;
    }
  }
  return sqliteInstance;
}

/**
 * Universal Database adapter using Supabase with automatic SQLite fallback
 */
export const db = {
  hospital: {
    findMany: async (args?: { where?: any; orderBy?: any; take?: number; skip?: number }) => {
      try {
        let query = supabase.from('Hospital').select('*');
        if (args?.where?.featured) {
          query = query.eq('featured', true);
        }
        if (args?.where?.country && args?.where?.country !== 'All') {
          query = query.eq('country', args.where.country);
        }
        if (args?.orderBy?.rating) {
          query = query.order('rating', { ascending: args.orderBy.rating === 'asc' });
        } else {
          query = query.order('rating', { ascending: false });
        }
        if (args?.take) {
          query = query.limit(args.take);
        }
        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          return data;
        }
      } catch (err) {
        console.warn('Supabase Hospital query error, using local fallback:', err);
      }

      // SQLite Fallback
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        let sql = 'SELECT * FROM Hospital';
        const params: any[] = [];
        const conditions: string[] = [];
        if (args?.where?.featured) {
          conditions.push('featured = 1');
        }
        if (args?.where?.country && args?.where?.country !== 'All') {
          conditions.push('country = ?');
        }
        if (conditions.length > 0) {
          sql += ' WHERE ' + conditions.join(' AND ');
        }
        sql += ' ORDER BY rating DESC';
        if (args?.take) {
          sql += ' LIMIT ?';
          params.push(args.take);
        }
        const rows = rawDb.prepare(sql).all(...params);
        return rows.map((r: any) => ({
          ...r,
          accredited: Boolean(r.accredited),
          featured: Boolean(r.featured),
        }));
      } catch {
        return [];
      }
    },
    findUnique: async (args: { where: { id: string } }) => {
      try {
        const { data, error } = await supabase.from('Hospital').select('*').eq('id', args.where.id).maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return null;
        return rawDb.prepare('SELECT * FROM Hospital WHERE id = ?').get(args.where.id);
      } catch {
        return null;
      }
    },
  },

  doctor: {
    findMany: async (args?: { where?: any; orderBy?: any; take?: number }) => {
      try {
        let query = supabase.from('Doctor').select('*');
        if (args?.where?.speciality && args?.where?.speciality !== 'All') {
          query = query.eq('speciality', args.where.speciality);
        }
        query = query.order('rating', { ascending: false });
        if (args?.take) {
          query = query.limit(args.take);
        }
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data;
      } catch (err) {
        console.warn('Supabase Doctor query error, using local fallback:', err);
      }

      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        let sql = 'SELECT * FROM Doctor';
        const params: any[] = [];
        if (args?.where?.speciality && args?.where?.speciality !== 'All') {
          sql += ' WHERE speciality = ?';
          params.push(args.where.speciality);
        }
        sql += ' ORDER BY rating DESC';
        if (args?.take) {
          sql += ' LIMIT ?';
          params.push(args.take);
        }
        return rawDb.prepare(sql).all(...params);
      } catch {
        return [];
      }
    },
  },

  procedure: {
    findMany: async (args?: { where?: any; orderBy?: any; take?: number }) => {
      try {
        let query = supabase.from('Procedure').select('*');
        if (args?.where?.category && args?.where?.category !== 'All') {
          query = query.eq('category', args.where.category);
        }
        query = query.order('name', { ascending: true });
        if (args?.take) {
          query = query.limit(args.take);
        }
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data;
      } catch (err) {
        console.warn('Supabase Procedure query error, using local fallback:', err);
      }

      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        let sql = 'SELECT * FROM Procedure';
        const params: any[] = [];
        if (args?.where?.category && args?.where?.category !== 'All') {
          sql += ' WHERE category = ?';
          params.push(args.where.category);
        }
        sql += ' ORDER BY name ASC';
        if (args?.take) {
          sql += ' LIMIT ?';
          params.push(args.take);
        }
        return rawDb.prepare(sql).all(...params);
      } catch {
        return [];
      }
    },
    findUnique: async (args: { where: { id: string } }) => {
      try {
        const { data, error } = await supabase.from('Procedure').select('*').eq('id', args.where.id).maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return null;
        return rawDb.prepare('SELECT * FROM Procedure WHERE id = ?').get(args.where.id);
      } catch {
        return null;
      }
    },
  },

  destination: {
    findMany: async (args?: { orderBy?: any; take?: number }) => {
      try {
        let query = supabase.from('Destination').select('*').order('hospitals', { ascending: false });
        if (args?.take) query = query.limit(args.take);
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data;
      } catch (err) {
        console.warn('Supabase Destination query error, using local fallback:', err);
      }

      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        return rawDb.prepare('SELECT * FROM Destination ORDER BY hospitals DESC').all();
      } catch {
        return [];
      }
    },
  },

  article: {
    findMany: async (args?: { orderBy?: any; take?: number }) => {
      try {
        let query = supabase.from('Article').select('*').order('publishedAt', { ascending: false });
        if (args?.take) query = query.limit(args.take);
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data;
      } catch (err) {
        console.warn('Supabase Article query error, using local fallback:', err);
      }

      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        let sql = 'SELECT * FROM Article ORDER BY publishedAt DESC';
        if (args?.take) sql += ` LIMIT ${args.take}`;
        return rawDb.prepare(sql).all();
      } catch {
        return [];
      }
    },
  },

  testimonial: {
    findMany: async (args?: { orderBy?: any; take?: number }) => {
      try {
        let query = supabase.from('Testimonial').select('*').order('createdAt', { ascending: false });
        if (args?.take) query = query.limit(args.take);
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data;
      } catch (err) {
        console.warn('Supabase Testimonial query error, using local fallback:', err);
      }

      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        return rawDb.prepare('SELECT * FROM Testimonial ORDER BY createdAt DESC').all();
      } catch {
        return [];
      }
    },
  },

  patientReview: {
    findMany: async (args?: { orderBy?: any; take?: number }) => {
      try {
        let query = supabase.from('PatientReview').select('*').order('createdAt', { ascending: false });
        if (args?.take) query = query.limit(args.take);
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        return rawDb.prepare('SELECT * FROM PatientReview ORDER BY createdAt DESC').all();
      } catch {
        return [];
      }
    },
  },

  quoteRequest: {
    create: async (args: { data: any }) => {
      const id = 'qr-' + Math.random().toString(36).substr(2, 9);
      const record = { id, ...args.data, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      try {
        const { data, error } = await supabase.from('QuoteRequest').insert(record).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare(`
            INSERT INTO QuoteRequest (id, name, email, phone, country, procedure, message, status, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
          `).run(record.id, record.name, record.email, record.phone, record.country, record.procedure, record.message, record.status || 'new');
        }
      } catch {}
      return record;
    },
  },

  medicalInquiry: {
    create: async (args: { data: any; include?: any }) => {
      const id = 'inq-' + Math.random().toString(36).substr(2, 9);
      const reports = args.data.reports?.create || [];
      const inquiryData = { ...args.data };
      delete inquiryData.reports;

      const record = {
        id,
        ...inquiryData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      try {
        const { data, error } = await supabase.from('MedicalInquiry').insert(record).select().maybeSingle();
        if (!error && data) {
          if (reports.length > 0) {
            const reportRecords = reports.map((r: any) => ({
              id: 'rep-' + Math.random().toString(36).substr(2, 9),
              inquiryId: id,
              fileName: r.fileName,
              storagePath: r.storagePath,
              fileType: r.fileType,
              fileSize: r.fileSize,
              createdAt: new Date().toISOString(),
            }));
            await supabase.from('MedicalReport').insert(reportRecords);
          }
          return { ...data, reports };
        }
      } catch (err) {
        console.warn('Supabase MedicalInquiry create error, falling back to SQLite:', err);
      }

      // SQLite Fallback
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare(`
            INSERT INTO MedicalInquiry (
              id, referenceNumber, patientName, email, phone, whatsapp, country, city,
              age, gender, treatmentId, treatmentName, treatmentOther, diagnosis,
              medicalHistory, currentCondition, preferredHospitalId, preferredHospitalName,
              preferredCity, travelTimeline, additionalNotes, status, createdAt, updatedAt
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
          `).run(
            record.id,
            record.referenceNumber,
            record.patientName,
            record.email,
            record.phone,
            record.whatsapp,
            record.country,
            record.city || null,
            record.age,
            record.gender,
            record.treatmentId || null,
            record.treatmentName,
            record.treatmentOther || null,
            record.diagnosis,
            record.medicalHistory || null,
            record.currentCondition || null,
            record.preferredHospitalId || null,
            record.preferredHospitalName || null,
            record.preferredCity || null,
            record.travelTimeline || null,
            record.additionalNotes || null,
            record.status || 'New'
          );

          for (const r of reports) {
            const repId = 'rep-' + Math.random().toString(36).substr(2, 9);
            rawDb.prepare(`
              INSERT INTO MedicalReport (id, inquiryId, fileName, storagePath, fileType, fileSize, createdAt)
              VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
            `).run(repId, record.id, r.fileName, r.storagePath, r.fileType, r.fileSize);
          }
        }
      } catch (err) {
        console.error('Failed to create inquiry in local database:', err);
      }

      return { ...record, reports };
    },

    findFirst: async (args: { where: { OR?: Array<{ id?: string; referenceNumber?: string }>; id?: string; referenceNumber?: string }; include?: any }) => {
      try {
        let query = supabase.from('MedicalInquiry').select('*, reports:MedicalReport(*)');
        if (args.where.id) {
          query = query.eq('id', args.where.id);
        } else if (args.where.referenceNumber) {
          query = query.eq('referenceNumber', args.where.referenceNumber);
        } else if (args.where.OR && args.where.OR.length > 0) {
          const target = args.where.OR[0]?.id || args.where.OR[1]?.referenceNumber;
          if (target) {
            query = query.or(`id.eq.${target},referenceNumber.eq.${target}`);
          }
        }
        const { data, error } = await query.maybeSingle();
        if (!error && data) return data;
      } catch {}

      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return null;
        let targetId = args.where.id || args.where.referenceNumber;
        if (!targetId && args.where.OR) {
          targetId = args.where.OR[0]?.id || args.where.OR[1]?.referenceNumber;
        }
        const inq: any = rawDb.prepare('SELECT * FROM MedicalInquiry WHERE id = ? OR referenceNumber = ?').get(targetId, targetId);
        if (inq) {
          const reports = rawDb.prepare('SELECT * FROM MedicalReport WHERE inquiryId = ?').all(inq.id);
          return { ...inq, reports };
        }
      } catch {}
      return null;
    },

    findUnique: async (args: { where: { id?: string; referenceNumber?: string }; include?: any }) => {
      try {
        let query = supabase.from('MedicalInquiry').select('*, reports:MedicalReport(*)');
        if (args.where.id) query = query.eq('id', args.where.id);
        if (args.where.referenceNumber) query = query.eq('referenceNumber', args.where.referenceNumber);
        const { data, error } = await query.maybeSingle();
        if (!error && data) return data;
      } catch {}

      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return null;
        let inq: any = null;
        if (args.where.id) {
          inq = rawDb.prepare('SELECT * FROM MedicalInquiry WHERE id = ?').get(args.where.id);
        } else if (args.where.referenceNumber) {
          inq = rawDb.prepare('SELECT * FROM MedicalInquiry WHERE referenceNumber = ?').get(args.where.referenceNumber);
        }
        if (inq) {
          const reports = rawDb.prepare('SELECT * FROM MedicalReport WHERE inquiryId = ?').all(inq.id);
          return { ...inq, reports };
        }
      } catch {}
      return null;
    },

    findMany: async (args?: { where?: any; orderBy?: any; skip?: number; take?: number; include?: any }) => {
      try {
        let query = supabase.from('MedicalInquiry').select('*, reports:MedicalReport(*)', { count: 'exact' });
        if (args?.where?.status) query = query.eq('status', args.where.status);
        query = query.order('createdAt', { ascending: false });
        if (args?.take) query = query.limit(args.take);
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data;
      } catch (err) {
        console.warn('Supabase inquiry findMany error, using local fallback:', err);
      }

      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        let sql = 'SELECT * FROM MedicalInquiry';
        const params: any[] = [];
        if (args?.where?.status) {
          sql += ' WHERE status = ?';
          params.push(args.where.status);
        }
        sql += ' ORDER BY createdAt DESC';
        if (args?.take) {
          sql += ' LIMIT ?';
          params.push(args.take);
        }
        const inquiries: any[] = rawDb.prepare(sql).all(...params);
        return inquiries.map((inq) => {
          const reports = rawDb.prepare('SELECT * FROM MedicalReport WHERE inquiryId = ?').all(inq.id);
          return { ...inq, reports };
        });
      } catch {
        return [];
      }
    },

    count: async (args?: { where?: any }) => {
      try {
        let query = supabase.from('MedicalInquiry').select('*', { count: 'exact', head: true });
        if (args?.where?.status) query = query.eq('status', args.where.status);
        const { count, error } = await query;
        if (!error && count !== null) return count;
      } catch {}

      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return 0;
        let sql = 'SELECT COUNT(*) as count FROM MedicalInquiry';
        if (args?.where?.status) {
          const res: any = rawDb.prepare(sql + ' WHERE status = ?').get(args.where.status);
          return res?.count || 0;
        }
        const res: any = rawDb.prepare(sql).get();
        return res?.count || 0;
      } catch {
        return 0;
      }
    },

    update: async (args: { where: { id: string }; data: any }) => {
      try {
        const { data, error } = await supabase.from('MedicalInquiry').update({
          ...args.data,
          updatedAt: new Date().toISOString(),
        }).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
      } catch {}

      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return null;
        const fields = Object.keys(args.data).map((k) => `${k} = ?`).join(', ');
        const values = Object.values(args.data);
        rawDb.prepare(`UPDATE MedicalInquiry SET ${fields}, updatedAt = datetime('now') WHERE id = ?`).run(...values, args.where.id);
        return rawDb.prepare('SELECT * FROM MedicalInquiry WHERE id = ?').get(args.where.id);
      } catch {
        return null;
      }
    },
  },

  medicalReport: {
    findUnique: async (args: { where: { id: string } }) => {
      try {
        const { data, error } = await supabase.from('MedicalReport').select('*').eq('id', args.where.id).maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return null;
        return rawDb.prepare('SELECT * FROM MedicalReport WHERE id = ?').get(args.where.id);
      } catch {
        return null;
      }
    },
  },
};
