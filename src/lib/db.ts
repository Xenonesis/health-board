import { supabase } from './supabase';
import path from 'path';
import { fallbackArticles } from './articles-data';

// Local SQLite fallback in case Supabase table is empty or offline (lazy loaded)
let sqliteInstance: unknown = null;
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
function parseSpecialities(val: unknown): string[] {
  if (Array.isArray(val)) return val as string[];
  if (typeof val === 'string') {
    try {
      return JSON.parse(val.replace(/\r?\n/g, ' '));
    } catch {
      return val.split(',').map((s) => s.trim()).filter(Boolean);
    }
  }
  return [];
}

/**
 * Universal Database adapter using Supabase with automatic SQLite fallback
 */
export const db = {
  $disconnect: async () => {
    try { sqliteInstance?.close(); } catch {}
    sqliteInstance = null;
  },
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
        if (args?.where?.location && args?.where?.location !== 'All') {
          query = query.ilike('location', `%${args.where.location}%`);
        }
        if (args?.where?.OR && Array.isArray(args.where.OR)) {
          const searchVal = args.where.OR[0]?.name?.contains || args.where.OR[0]?.location?.contains || args.where.OR[0]?.description?.contains;
          if (searchVal) {
            query = query.or(`name.ilike.%${searchVal}%,location.ilike.%${searchVal}%,description.ilike.%${searchVal}%`);
          }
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
        if (!error && data) {
          return data.map((h: Record<string, unknown>) => ({
            ...h,
            specialities: parseSpecialities(h.specialities)
          }));
        }
        if (error) {
          console.error('Supabase query error:', error);
        }
      } catch (err) {
        console.warn('Supabase Hospital query error, using local fallback:', err);
      }

      // SQLite Fallback
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        let sql = 'SELECT * FROM Hospital';
        const params: (string | number | boolean | null)[] = [];
        const conditions: string[] = [];
        if (args?.where?.featured) {
          conditions.push('featured = 1');
        }
        if (args?.where?.country && args?.where?.country !== 'All') {
          conditions.push('country = ?');
          params.push(args.where.country);
        }
        if (args?.where?.location && args?.where?.location !== 'All') {
          conditions.push('location LIKE ?');
          params.push(`%${args.where.location}%`);
        }
        if (args?.where?.OR && Array.isArray(args.where.OR)) {
          const orParts: string[] = [];
          for (const cond of args.where.OR) {
            if (cond.name?.contains) {
              orParts.push('name LIKE ?');
              params.push(`%${cond.name.contains}%`);
            }
            if (cond.location?.contains) {
              orParts.push('location LIKE ?');
              params.push(`%${cond.location.contains}%`);
            }
            if (cond.country?.contains) {
              orParts.push('country LIKE ?');
              params.push(`%${cond.country.contains}%`);
            }
          }
          if (orParts.length > 0) {
            conditions.push(`(${orParts.join(' OR ')})`);
          }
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
          specialities: parseSpecialities(r.specialities)
        }));
      } catch {
        return [];
      }
    },
    findUnique: async (args: { where: { id: string } }) => {
      try {
        const { data, error } = await supabase.from('Hospital').select('*').eq('id', args.where.id).maybeSingle();
        if (!error && data) {
          return {
            ...data,
            specialities: Array.isArray(data.specialities) ? data.specialities : JSON.parse(data.specialities || '[]')
          };
        }
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return null;
        const row = rawDb.prepare('SELECT * FROM Hospital WHERE id = ?').get(args.where.id);
        if (!row) return null;
        return {
          ...row,
          accredited: Boolean(row.accredited),
          featured: Boolean(row.featured),
          specialities: Array.isArray(row.specialities) ? row.specialities : JSON.parse(row.specialities || '[]')
        };
      } catch {
        return null;
      }
    },
    create: async (args: { data: any }) => {
      const id = args.data.id || 'hosp-' + Math.random().toString(36).substr(2, 9);
      const specialitiesStr = Array.isArray(args.data.specialities) ? JSON.stringify(args.data.specialities) : args.data.specialities || '[]';
      const record = {
        id,
        name: args.data.name,
        location: args.data.location,
        country: args.data.country || 'India',
        image: args.data.image || 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&auto=format&fit=crop&q=80',
        description: args.data.description || '',
        rating: Number(args.data.rating) || 4.8,
        reviews: Number(args.data.reviews) || 0,
        accredited: Boolean(args.data.accredited ?? true),
        featured: Boolean(args.data.featured ?? false),
        specialities: specialitiesStr,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      try {
        const { data, error } = await supabase.from('Hospital').insert(record).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare(`
            INSERT INTO Hospital (id, name, location, country, image, description, rating, reviews, accredited, featured, specialities, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
          `).run(record.id, record.name, record.location, record.country, record.image, record.description, record.rating, record.reviews, record.accredited ? 1 : 0, record.featured ? 1 : 0, record.specialities);
        }
      } catch {}
      return record;
    },
    update: async (args: { where: { id: string }; data: any }) => {
      const updateData: any = { ...args.data, updatedAt: new Date().toISOString() };
      if (Array.isArray(updateData.specialities)) {
        updateData.specialities = JSON.stringify(updateData.specialities);
      }
      try {
        const { data, error } = await supabase.from('Hospital').update(updateData).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          const fields = Object.keys(updateData).map((k) => `${k} = ?`).join(', ');
          const values = Object.values(updateData);
          rawDb.prepare(`UPDATE Hospital SET ${fields} WHERE id = ?`).run(...values, args.where.id);
          return rawDb.prepare('SELECT * FROM Hospital WHERE id = ?').get(args.where.id);
        }
      } catch {}
      return updateData;
    },
    delete: async (args: { where: { id: string } }) => {
      try {
        await supabase.from('Hospital').delete().eq('id', args.where.id);
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare('DELETE FROM Hospital WHERE id = ?').run(args.where.id);
        }
      } catch {}
      return { success: true, id: args.where.id };
    },
    count: async () => {
      try {
        const { count, error } = await supabase.from('Hospital').select('*', { count: 'exact', head: true });
        if (!error && count !== null) return count;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          const res: any = rawDb.prepare('SELECT COUNT(*) as count FROM Hospital').get();
          return res?.count || 0;
        }
      } catch {}
      return 0;
    },
    deleteMany: async () => {
      try { await supabase.from('Hospital').delete(); } catch {}
      try { getSqliteDb()?.prepare('DELETE FROM Hospital').run(); } catch {}
      return { count: 0 };
    }
  },

  doctor: {
    findMany: async (args?: { where?: any; orderBy?: any; take?: number }) => {
      try {
        let query = supabase.from('Doctor').select('*');
        if (args?.where?.speciality && args?.where?.speciality !== 'All') {
          query = query.eq('speciality', args.where.speciality);
        }
        if (args?.where?.hospital && args?.where?.hospital !== 'All') {
          query = query.ilike('hospital', `%${args.where.hospital}%`);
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
        const params: (string | number | boolean | null)[] = [];
        const conditions: string[] = [];
        if (args?.where?.speciality && args?.where?.speciality !== 'All') {
          conditions.push('speciality = ?');
          params.push(args.where.speciality);
        }
        if (args?.where?.hospital && args?.where?.hospital !== 'All') {
          conditions.push('hospital LIKE ?');
          params.push(`%${args.where.hospital}%`);
        }
        if (args?.where?.OR && Array.isArray(args.where.OR)) {
          const orParts: string[] = [];
          for (const cond of args.where.OR) {
            if (cond.name?.contains) {
              orParts.push('name LIKE ?');
              params.push(`%${cond.name.contains}%`);
            }
            if (cond.speciality?.contains) {
              orParts.push('speciality LIKE ?');
              params.push(`%${cond.speciality.contains}%`);
            }
            if (cond.hospital?.contains) {
              orParts.push('hospital LIKE ?');
              params.push(`%${cond.hospital.contains}%`);
            }
          }
          if (orParts.length > 0) {
            conditions.push(`(${orParts.join(' OR ')})`);
          }
        }
        if (conditions.length > 0) {
          sql += ' WHERE ' + conditions.join(' AND ');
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
    findUnique: async (args: { where: { id: string } }) => {
      try {
        const { data, error } = await supabase.from('Doctor').select('*').eq('id', args.where.id).maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return null;
        return rawDb.prepare('SELECT * FROM Doctor WHERE id = ?').get(args.where.id);
      } catch {
        return null;
      }
    },
    create: async (args: { data: any }) => {
      const id = args.data.id || 'doc-' + Math.random().toString(36).substr(2, 9);
      const record = {
        id,
        name: args.data.name,
        speciality: args.data.speciality,
        hospital: args.data.hospital,
        location: args.data.location || 'Delhi NCR, India',
        image: args.data.image || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&auto=format&fit=crop&q=80',
        experience: Number(args.data.experience) || 12,
        rating: Number(args.data.rating) || 4.9,
        reviews: Number(args.data.reviews) || 0,
        qualifications: args.data.qualifications || 'MBBS, MS, MCh, Fellowship',
        about: args.data.about || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      try {
        const { data, error } = await supabase.from('Doctor').insert(record).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare(`
            INSERT INTO Doctor (id, name, speciality, hospital, location, image, experience, rating, reviews, qualifications, about, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
          `).run(record.id, record.name, record.speciality, record.hospital, record.location, record.image, record.experience, record.rating, record.reviews, record.qualifications, record.about);
        }
      } catch {}
      return record;
    },
    update: async (args: { where: { id: string }; data: any }) => {
      const updateData: any = { ...args.data, updatedAt: new Date().toISOString() };
      try {
        const { data, error } = await supabase.from('Doctor').update(updateData).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          const fields = Object.keys(updateData).map((k) => `${k} = ?`).join(', ');
          const values = Object.values(updateData);
          rawDb.prepare(`UPDATE Doctor SET ${fields} WHERE id = ?`).run(...values, args.where.id);
          return rawDb.prepare('SELECT * FROM Doctor WHERE id = ?').get(args.where.id);
        }
      } catch {}
      return updateData;
    },
    delete: async (args: { where: { id: string } }) => {
      try {
        await supabase.from('Doctor').delete().eq('id', args.where.id);
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare('DELETE FROM Doctor WHERE id = ?').run(args.where.id);
        }
      } catch {}
      return { success: true, id: args.where.id };
    },
    count: async () => {
      try {
        const { count, error } = await supabase.from('Doctor').select('*', { count: 'exact', head: true });
        if (!error && count !== null) return count;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          const res: any = rawDb.prepare('SELECT COUNT(*) as count FROM Doctor').get();
          return res?.count || 0;
        }
      } catch {}
      return 0;
    },
    deleteMany: async () => {
      try { await supabase.from('Doctor').delete(); } catch {}
      try { getSqliteDb()?.prepare('DELETE FROM Doctor').run(); } catch {}
      return { count: 0 };
    }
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
        if (!error && data && data.length > 0) {
          return data.map((p: any) => ({
            ...p,
            destinations: Array.isArray(p.destinations) ? p.destinations : JSON.parse(p.destinations || '[]')
          }));
        }
      } catch (err) {
        console.warn('Supabase Procedure query error, using local fallback:', err);
      }

      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        let sql = 'SELECT * FROM Procedure';
        const params: (string | number | boolean | null)[] = [];
        const conditions: string[] = [];
        if (args?.where?.category && args?.where?.category !== 'All') {
          conditions.push('category = ?');
          params.push(args.where.category);
        }
        if (args?.where?.OR && Array.isArray(args.where.OR)) {
          const orParts: string[] = [];
          for (const cond of args.where.OR) {
            if (cond.name?.contains) {
              orParts.push('name LIKE ?');
              params.push(`%${cond.name.contains}%`);
            }
            if (cond.description?.contains) {
              orParts.push('description LIKE ?');
              params.push(`%${cond.description.contains}%`);
            }
          }
          if (orParts.length > 0) {
            conditions.push(`(${orParts.join(' OR ')})`);
          }
        }
        if (conditions.length > 0) {
          sql += ' WHERE ' + conditions.join(' AND ');
        }
        sql += ' ORDER BY name ASC';
        if (args?.take) {
          sql += ' LIMIT ?';
          params.push(args.take);
        }
        const rows = rawDb.prepare(sql).all(...params);
        return rows.map((p: any) => ({
          ...p,
          destinations: Array.isArray(p.destinations) ? p.destinations : JSON.parse(p.destinations || '[]')
        }));
      } catch {
        return [];
      }
    },
    findUnique: async (args: { where: { id: string } }) => {
      try {
        const { data, error } = await supabase.from('Procedure').select('*').eq('id', args.where.id).maybeSingle();
        if (!error && data) {
          return {
            ...data,
            destinations: Array.isArray(data.destinations) ? data.destinations : JSON.parse(data.destinations || '[]')
          };
        }
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return null;
        const row = rawDb.prepare('SELECT * FROM Procedure WHERE id = ?').get(args.where.id);
        if (!row) return null;
        return {
          ...row,
          destinations: Array.isArray(row.destinations) ? row.destinations : JSON.parse(row.destinations || '[]')
        };
      } catch {
        return null;
      }
    },
    create: async (args: { data: any }) => {
      const id = args.data.id || 'proc-' + Math.random().toString(36).substr(2, 9);
      const destinationsStr = Array.isArray(args.data.destinations) ? JSON.stringify(args.data.destinations) : args.data.destinations || '["India"]';
      const startingPrice = Number(args.data.startingPrice) || 150000;
      const record = {
        id,
        name: args.data.name,
        category: args.data.category || 'General Surgery',
        description: args.data.description || '',
        image: args.data.image || 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&auto=format&fit=crop&q=80',
        icon: args.data.icon || 'Heart',
        startingPrice,
        inrPrice: startingPrice,
        priceCurrency: 'INR',
        destinations: destinationsStr,
        duration: args.data.duration || '3-5 Days',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      try {
        const { data, error } = await supabase.from('Procedure').insert(record).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare(`
            INSERT INTO Procedure (id, name, category, description, image, icon, startingPrice, inrPrice, priceCurrency, destinations, duration, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
          `).run(record.id, record.name, record.category, record.description, record.image, record.icon, record.startingPrice, record.inrPrice, record.priceCurrency, record.destinations, record.duration);
        }
      } catch {}
      return record;
    },
    update: async (args: { where: { id: string }; data: any }) => {
      const updateData: any = { ...args.data, updatedAt: new Date().toISOString() };
      if (Array.isArray(updateData.destinations)) {
        updateData.destinations = JSON.stringify(updateData.destinations);
      }
      if (updateData.startingPrice && !updateData.inrPrice) {
        updateData.inrPrice = Number(updateData.startingPrice);
      }
      try {
        const { data, error } = await supabase.from('Procedure').update(updateData).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          const fields = Object.keys(updateData).map((k) => `${k} = ?`).join(', ');
          const values = Object.values(updateData);
          rawDb.prepare(`UPDATE Procedure SET ${fields} WHERE id = ?`).run(...values, args.where.id);
          return rawDb.prepare('SELECT * FROM Procedure WHERE id = ?').get(args.where.id);
        }
      } catch {}
      return updateData;
    },
    delete: async (args: { where: { id: string } }) => {
      try {
        await supabase.from('Procedure').delete().eq('id', args.where.id);
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare('DELETE FROM Procedure WHERE id = ?').run(args.where.id);
        }
      } catch {}
      return { success: true, id: args.where.id };
    },
    count: async () => {
      try {
        const { count, error } = await supabase.from('Procedure').select('*', { count: 'exact', head: true });
        if (!error && count !== null) return count;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          const res: any = rawDb.prepare('SELECT COUNT(*) as count FROM Procedure').get();
          return res?.count || 0;
        }
      } catch {}
      return 0;
    },
    deleteMany: async () => {
      try { await supabase.from('Procedure').delete(); } catch {}
      try { getSqliteDb()?.prepare('DELETE FROM Procedure').run(); } catch {}
      return { count: 0 };
    }
  },

  article: {
    findMany: async (args?: { where?: { category?: string }; orderBy?: { publishedAt?: 'asc' | 'desc' }; take?: number }) => {
      type ArticleRecord = {
        id: string;
        title: string;
        excerpt: string;
        content: string;
        image: string;
        category: string;
        author: string;
        publishedAt: string;
        readTime: number;
        createdAt?: string;
        updatedAt?: string;
      };
      let remoteArticles: ArticleRecord[] = [];
      try {
        let query = supabase.from('Article').select('*');
        if (args?.where?.category && args?.where?.category !== 'All') {
          query = query.eq('category', args.where.category);
        }
        query = query.order('publishedAt', { ascending: false });
        const { data, error } = await query;
        if (!error && data) remoteArticles = data as unknown as ArticleRecord[];
      } catch (err) {
        console.warn('Supabase Article query error:', err);
      }

      try {
        const rawDb = getSqliteDb();
        let localArticles: ArticleRecord[] = [];
        if (rawDb) {
          let sql = 'SELECT * FROM Article';
          const params: (string | number | boolean | null)[] = [];
          if (args?.where?.category && args?.where?.category !== 'All') {
            sql += ' WHERE category = ?';
            params.push(args.where.category);
          }
          sql += ' ORDER BY publishedAt DESC';
          localArticles = rawDb.prepare(sql).all(...params) as ArticleRecord[];
        }
        const combined = new Map<string, ArticleRecord>();
        for (const item of fallbackArticles) combined.set((item.title || item.id).trim().toLowerCase(), item as unknown as ArticleRecord);
        for (const item of localArticles) combined.set((item.title || item.id).trim().toLowerCase(), item);
        for (const item of remoteArticles) combined.set((item.title || item.id).trim().toLowerCase(), item);
        let list = Array.from(combined.values());
        if (args?.where?.category && args?.where?.category !== 'All') {
          const cat = args.where.category.toLowerCase();
          list = list.filter((a) => a.category?.toLowerCase() === cat || a.category?.toLowerCase().includes(cat));
        }
        let result = list.sort(
          (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
        if (args?.take) result = result.slice(0, args.take);
        return result;
      } catch {
        const combined = new Map<string, ArticleRecord>();
        for (const item of fallbackArticles) combined.set((item.title || item.id).trim().toLowerCase(), item as unknown as ArticleRecord);
        for (const item of remoteArticles) combined.set((item.title || item.id).trim().toLowerCase(), item);
        if (args?.where?.category && args?.where?.category !== 'All') {
          const cat = args.where.category.toLowerCase();
          list = list.filter((a) => a.category?.toLowerCase() === cat || a.category?.toLowerCase().includes(cat));
        }
        let result = list.sort(
          (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
        );
        if (args?.take) result = result.slice(0, args.take);
        return result;
      }
    },
    findUnique: async (args: { where: { id: string } }) => {
      try {
        const { data, error } = await supabase.from('Article').select('*').eq('id', args.where.id).maybeSingle();
        if (!error && data) return data;
      } catch (err) {
        console.warn('findUnique supabase error:', err);
      }
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          const res = rawDb.prepare('SELECT * FROM Article WHERE id = ?').get(args.where.id);
          if (res) return res;
        }
      } catch (err) {
        console.error('findUnique sqlite error:', err);
      }
      const match = fallbackArticles.find((a) => a.id === args.where.id);
      return match ? (match as unknown as ArticleRecord) : null;
    },
    create: async (args: { data: any }) => {
      const id = args.data.id || 'art-' + Math.random().toString(36).substr(2, 9);
      const record = {
        id,
        title: args.data.title,
        excerpt: args.data.excerpt || '',
        content: args.data.content || '',
        image: args.data.image || 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&auto=format&fit=crop&q=80',
        category: args.data.category || 'Medical Tourism Guide',
        author: args.data.author || 'Mediserve Editorial Board',
        publishedAt: args.data.publishedAt || new Date().toISOString(),
        readTime: Number(args.data.readTime) || 5,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      try {
        const { data, error } = await supabase.from('Article').insert(record).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare(`
            INSERT INTO Article (id, title, excerpt, content, image, category, author, publishedAt, readTime, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
          `).run(record.id, record.title, record.excerpt, record.content, record.image, record.category, record.author, record.publishedAt, record.readTime);
        }
      } catch {}
      return record;
    },
    update: async (args: { where: { id: string }; data: any }) => {
      const updateData: any = { ...args.data, updatedAt: new Date().toISOString() };
      try {
        const { data, error } = await supabase.from('Article').update(updateData).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          const fields = Object.keys(updateData).map((k) => `${k} = ?`).join(', ');
          const values = Object.values(updateData);
          rawDb.prepare(`UPDATE Article SET ${fields} WHERE id = ?`).run(...values, args.where.id);
          return rawDb.prepare('SELECT * FROM Article WHERE id = ?').get(args.where.id);
        }
      } catch {}
      return updateData;
    },
    delete: async (args: { where: { id: string } }) => {
      try {
        await supabase.from('Article').delete().eq('id', args.where.id);
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare('DELETE FROM Article WHERE id = ?').run(args.where.id);
        }
      } catch {}
      return { success: true, id: args.where.id };
    },
    count: async () => {
      try {
        const { count, error } = await supabase.from('Article').select('*', { count: 'exact', head: true });
        if (!error && count !== null) return count;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          const res: any = rawDb.prepare('SELECT COUNT(*) as count FROM Article').get();
          return res?.count || 0;
        }
      } catch {}
      return 0;
    },
    deleteMany: async () => {
      try { await supabase.from('Article').delete(); } catch {}
      try { getSqliteDb()?.prepare('DELETE FROM Article').run(); } catch {}
      return { count: 0 };
    }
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
    deleteMany: async () => {
      try { await supabase.from('Destination').delete(); } catch {}
      try { getSqliteDb()?.prepare('DELETE FROM Destination').run(); } catch {}
      return { count: 0 };
    },
    update: async (args: { where: { id: string }; data: any }) => {
      const updateData: any = { ...args.data, updatedAt: new Date().toISOString() };
      try {
        const { data, error } = await supabase.from('Destination').update(updateData).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          const fields = Object.keys(updateData).map((k) => `${k} = ?`).join(', ');
          const values = Object.values(updateData);
          rawDb.prepare(`UPDATE Destination SET ${fields}, updatedAt = datetime('now') WHERE id = ?`).run(...values, args.where.id);
          return rawDb.prepare('SELECT * FROM Destination WHERE id = ?').get(args.where.id);
        }
      } catch {}
      return updateData;
    },
    create: async (args: { data: any }) => {
      const id = args.data.id || 'des-' + Math.random().toString(36).substr(2, 9);
      const record = {
        id,
        name: args.data.name,
        country: args.data.country || 'India',
        currency: args.data.currency || 'INR',
        image: args.data.image || 'https://images.unsplash.com/photo-1521295121783-8a321d551ad9?w=800&auto=format&fit=crop&q=80',
        description: args.data.description || '',
        hospitals: Number(args.data.hospitals) || 0,
        treatments: Number(args.data.treatments) || 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      try {
        const { data, error } = await supabase.from('Destination').insert(record).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare(`
            INSERT INTO Destination (id, name, country, currency, image, description, hospitals, treatments, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
          `).run(record.id, record.name, record.country, record.currency, record.image, record.description, record.hospitals, record.treatments);
        }
      } catch {}
      return record;
    }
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
    deleteMany: async () => {
      try { await supabase.from('Testimonial').delete(); } catch {}
      try { getSqliteDb()?.prepare('DELETE FROM Testimonial').run(); } catch {}
      return { count: 0 };
    },
    create: async (args: { data: any }) => {
      const id = args.data.id || 'tes-' + Math.random().toString(36).substr(2, 9);
      const record = {
        id,
        patientName: args.data.patientName,
        country: args.data.country,
        flag: args.data.flag || '🌐',
        treatment: args.data.treatment,
        hospital: args.data.hospital,
        image: args.data.image || 'https://images.unsplash.com/photo-1573497019940-1c10d5278f95?w=400&auto=format&fit=crop&q=80',
        rating: Number(args.data.rating) || 5,
        content: args.data.content || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      try {
        const { data, error } = await supabase.from('Testimonial').insert(record).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare(`
            INSERT INTO Testimonial (id, patientName, country, flag, treatment, hospital, image, rating, content, createdAt, updatedAt)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'), datetime('now'))
          `).run(record.id, record.patientName, record.country, record.flag, record.treatment, record.hospital, record.image, record.rating, record.content);
        }
      } catch {}
      return record;
    },
    update: async (args: { where: { id: string }; data: any }) => {
      const updateData: any = { ...args.data, updatedAt: new Date().toISOString() };
      try {
        const { data, error } = await supabase.from('Testimonial').update(updateData).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          const fields = Object.keys(updateData).map((k) => `${k} = ?`).join(', ');
          const values = Object.values(updateData);
          rawDb.prepare(`UPDATE Testimonial SET ${fields}, updatedAt = datetime('now') WHERE id = ?`).run(...values, args.where.id);
          return rawDb.prepare('SELECT * FROM Testimonial WHERE id = ?').get(args.where.id);
        }
      } catch {}
      return updateData;
    }
  },

  patientReview: {
    findMany: async (args?: { where?: any; orderBy?: any; take?: number }) => {
      try {
        let query = supabase.from('PatientReview').select('*').order('createdAt', { ascending: false });
        if (args?.take) query = query.limit(args.take);
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        let sql = 'SELECT * FROM PatientReview';
        const conditions: string[] = [];
        const params: (string | number | boolean | null)[] = [];
        if (args?.where?.treatment?.contains) {
          conditions.push('treatment LIKE ?');
          params.push(`%${args.where.treatment.contains}%`);
        }
        if (args?.where?.hospital?.contains) {
          conditions.push('hospital LIKE ?');
          params.push(`%${args.where.hospital.contains}%`);
        }
        if (args?.where?.doctor?.contains) {
          conditions.push('doctor LIKE ?');
          params.push(`%${args.where.doctor.contains}%`);
        }
        if (conditions.length > 0) {
          sql += ' WHERE ' + conditions.join(' AND ');
        }
        sql += ' ORDER BY createdAt DESC';
        if (args?.take) {
          sql += ` LIMIT ${args.take}`;
        }
        return rawDb.prepare(sql).all(...params);
      } catch {
        return [];
      }
    },
    create: async (args: { data: any }) => {
      const id = 'pr-' + Math.random().toString(36).substr(2, 9);
      const record = { id, ...args.data, createdAt: new Date().toISOString(), helpful: 0 };
      try {
        const { data, error } = await supabase.from('PatientReview').insert(record).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          rawDb.prepare(`
            INSERT INTO PatientReview (id, patientName, country, hospital, doctor, treatment, rating, comment, verified, helpful, createdAt)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now'))
          `).run(record.id, record.patientName, record.country, record.hospital, record.doctor || '', record.treatment, record.rating, record.comment, record.verified ? 1 : 0, record.helpful);
        }
      } catch {}
      return record;
    },
    update: async (args: { where: { id: string }; data: any }) => {
      try {
        const { data, error } = await supabase.from('PatientReview').update(args.data).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (rawDb && args.data.helpful !== undefined) {
          rawDb.prepare('UPDATE PatientReview SET helpful = ? WHERE id = ?').run(args.data.helpful, args.where.id);
        }
      } catch {}
      return { id: args.where.id, ...args.data };
    },
    deleteMany: async () => {
      try { await supabase.from('PatientReview').delete(); } catch {}
      try { getSqliteDb()?.prepare('DELETE FROM PatientReview').run(); } catch {}
      return { count: 0 };
    }
  },

  quoteRequest: {
    create: async (args: {
      data: {
        name: string;
        email: string;
        phone: string;
        country?: string;
        procedure?: string;
        message?: string;
        status?: string;
      };
    }) => {
      const id = 'qr-' + Math.random().toString(36).substring(2, 11);
      const record = {
        id,
        name: args.data.name,
        email: args.data.email,
        phone: args.data.phone,
        country: args.data.country || '',
        procedure: args.data.procedure || '',
        message: args.data.message || '',
        status: args.data.status || 'new',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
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
          `).run(record.id, record.name, record.email, record.phone, record.country, record.procedure, record.message, record.status);
        }
      } catch {}
      return record;
    },
    findMany: async (args?: { orderBy?: Record<string, 'asc' | 'desc'>; take?: number }) => {
      try {
        let query = supabase.from('QuoteRequest').select('*');
        if (args?.take) query = query.limit(args.take);
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        let sql = 'SELECT * FROM QuoteRequest ORDER BY createdAt DESC';
        if (args?.take) sql += ` LIMIT ${args.take}`;
        return rawDb.prepare(sql).all();
      } catch {
        return [];
      }
    },
    deleteMany: async () => {
      try { await supabase.from('QuoteRequest').delete(); } catch {}
      return { count: 0 };
    }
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

    findFirst: async (args: { where: { OR?: Array<{ id?: string; referenceNumber?: string; email?: string }>; id?: string; referenceNumber?: string; email?: string }; include?: any }) => {
      try {
        const rawDb = getSqliteDb();
        if (rawDb) {
          let inq: unknown = null;
          if (args.where.id) {
            inq = rawDb.prepare('SELECT * FROM MedicalInquiry WHERE id = ?').get(args.where.id);
          } else if (args.where.referenceNumber) {
            inq = rawDb.prepare('SELECT * FROM MedicalInquiry WHERE referenceNumber = ?').get(args.where.referenceNumber);
          } else if (args.where.email) {
            inq = rawDb.prepare('SELECT * FROM MedicalInquiry WHERE email = ?').get(args.where.email);
          } else if (args.where.OR && args.where.OR.length > 0) {
            for (const item of args.where.OR) {
              if (item.id) inq = rawDb.prepare('SELECT * FROM MedicalInquiry WHERE id = ?').get(item.id);
              else if (item.referenceNumber) inq = rawDb.prepare('SELECT * FROM MedicalInquiry WHERE referenceNumber = ?').get(item.referenceNumber);
              else if (item.email) inq = rawDb.prepare('SELECT * FROM MedicalInquiry WHERE email = ?').get(item.email);
              if (inq) break;
            }
          }
          if (inq && typeof inq === 'object' && 'id' in inq) {
            const reports = rawDb.prepare('SELECT * FROM MedicalReport WHERE inquiryId = ?').all(inq.id);
            return { ...inq, reports };
          }
        }
      } catch {}

      try {
        let query = supabase.from('MedicalInquiry').select('*, reports:MedicalReport(*)');
        if (args.where.id) {
          query = query.eq('id', args.where.id);
        } else if (args.where.referenceNumber) {
          query = query.eq('referenceNumber', args.where.referenceNumber);
        } else if (args.where.email) {
          query = query.eq('email', args.where.email);
        } else if (args.where.OR && args.where.OR.length > 0) {
          const conditions = args.where.OR.map((item) => {
            if (item.id) return `id.eq.${item.id}`;
            if (item.referenceNumber) return `referenceNumber.eq.${item.referenceNumber}`;
            if (item.email) return `email.eq.${item.email}`;
            return '';
          }).filter(Boolean).join(',');
          if (conditions) {
            query = query.or(conditions);
          }
        }
        const { data, error } = await query.maybeSingle();
        if (!error && data) return data;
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
        const params: (string | number | boolean | null)[] = [];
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
    findFirst: async (args: { where: any }) => {
      try {
        let query = supabase.from('MedicalReport').select('*');
        if (args.where?.id) query = query.eq('id', args.where.id);
        const { data, error } = await query.maybeSingle();
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return null;
        if (args.where?.id) {
          return rawDb.prepare('SELECT * FROM MedicalReport WHERE id = ?').get(args.where.id);
        }
        return rawDb.prepare('SELECT * FROM MedicalReport LIMIT 1').get();
      } catch {
        return null;
      }
    },
    findMany: async (args?: { where?: any }) => {
      try {
        let query = supabase.from('MedicalReport').select('*');
        if (args?.where?.inquiryId) query = query.eq('inquiryId', args.where.inquiryId);
        const { data, error } = await query;
        if (!error && data) return data;
      } catch {}
      try {
        const rawDb = getSqliteDb();
        if (!rawDb) return [];
        if (args?.where?.inquiryId) {
          return rawDb.prepare('SELECT * FROM MedicalReport WHERE inquiryId = ?').all(args.where.inquiryId);
        }
        return rawDb.prepare('SELECT * FROM MedicalReport').all();
      } catch {
        return [];
      }
    }
  },
};
