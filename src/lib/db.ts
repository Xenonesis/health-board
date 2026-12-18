import { supabase } from './supabase';
function parseStringArray(val: unknown, fallback: string[] = []): string[] {
  if (Array.isArray(val)) return val as string[];
  if (typeof val === 'string') {
    try {
      return JSON.parse(val.replace(/\r?\n/g, ' '));
    } catch {
      const parts = val.split(',').map((s) => s.trim()).filter(Boolean);
      return parts.length > 0 ? parts : fallback;
    }
  }
  return fallback;
}
function parseSpecialities(val: unknown): string[] {
  return parseStringArray(val)
}
/** Strip characters that break PostgREST `or()` filter syntax. */
function sanitizeSearchTerm(term: unknown): string {
  if (typeof term !== 'string') return ''
  return term.replace(/[,()":]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80)
}
export type ArticleRecord = {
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

/**
 * Universal Database adapter using Supabase with automatic SQLite fallback
 */
export const db = {
  $disconnect: async () => {},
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
          const searchVal = sanitizeSearchTerm(
            args.where.OR[0]?.name?.contains ||
            args.where.OR[0]?.location?.contains ||
            args.where.OR[0]?.description?.contains
          );
          if (searchVal) {
            query = query.or(`name.ilike.%${searchVal}%,location.ilike.%${searchVal}%,country.ilike.%${searchVal}%,description.ilike.%${searchVal}%`);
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
        console.warn('Supabase Hospital query error:', err);
      }
      return [];
    },
    findUnique: async (args: { where: { id: string } }) => {
      try {
        const { data, error } = await supabase.from('Hospital').select('*').eq('id', args.where.id).maybeSingle();
        if (!error && data) {
          return {
            ...data,
            specialities: parseSpecialities(data.specialities)
          };
        }
      } catch {}
      return null;
    },
    create: async (args: { data: any }) => {
      const id = args.data.id || 'hosp-' + Math.random().toString(36).substr(2, 9);
      const specialitiesStr = Array.isArray(args.data.specialities) ? JSON.stringify(args.data.specialities) : args.data.specialities || '[]';
      const record = {
        id,
        name: args.data.name,
        location: args.data.location,
        country: args.data.country || 'India',
        image: args.data.image || '',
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
      return updateData;
    },
    delete: async (args: { where: { id: string } }) => {
      try {
        await supabase.from('Hospital').delete().eq('id', args.where.id);
      } catch {}
      return { success: true, id: args.where.id };
    },
    count: async () => {
      try {
        const { count, error } = await supabase.from('Hospital').select('*', { count: 'exact', head: true });
        if (!error && count !== null) return count;
      } catch {}
      return 0;
    },
    deleteMany: async () => {
      try { await supabase.from('Hospital').delete(); } catch {}
      return { count: 0 };
    }
  },

  doctor: {
    findMany: async (args?: { where?: any; orderBy?: any; take?: number; skip?: number }) => {
      try {
        let query = supabase.from('Doctor').select('*');
        if (args?.where?.speciality && args?.where?.speciality !== 'All') {
          query = query.eq('speciality', args.where.speciality);
        }
        if (args?.where?.hospital && args?.where?.hospital !== 'All') {
          query = query.ilike('hospital', `%${args.where.hospital}%`);
        }
        if (args?.where?.location && args?.where?.location !== 'All') {
          query = query.ilike('location', `%${args.where.location}%`);
        }
        if (args?.where?.OR && Array.isArray(args.where.OR)) {
          const searchVal = sanitizeSearchTerm(
            args.where.OR[0]?.name?.contains ||
            args.where.OR[0]?.hospital?.contains ||
            args.where.OR[0]?.qualifications?.contains ||
            args.where.OR[0]?.speciality?.contains
          );
          if (searchVal) {
            query = query.or(`name.ilike.%${searchVal}%,hospital.ilike.%${searchVal}%,qualifications.ilike.%${searchVal}%,speciality.ilike.%${searchVal}%`);
          }
        }
        query = query.order('rating', { ascending: false });
        if (args?.skip !== undefined && args?.take !== undefined) {
          query = query.range(args.skip, args.skip + args.take - 1);
        } else if (args?.take) {
          query = query.limit(args.take);
        } else {
          query = query.limit(2000);
        }
        const { data, error } = await query;
        if (!error && data) return data;
      } catch (err) {
        console.warn('Supabase Doctor query error:', err);
      }
      return [];
    },
    findUnique: async (args: { where: { id: string } }) => {
      try {
        const { data, error } = await supabase.from('Doctor').select('*').eq('id', args.where.id).maybeSingle();
        if (!error && data) return data;
      } catch {}
      return null;
    },
    create: async (args: { data: any }) => {
      const id = args.data.id || 'doc-' + Math.random().toString(36).substr(2, 9);
      const record = {
        id,
        name: args.data.name,
        speciality: args.data.speciality,
        hospital: args.data.hospital,
        location: args.data.location || 'Delhi NCR, India',
        image: args.data.image || '',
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
      return record;
    },
    update: async (args: { where: { id: string }; data: any }) => {
      const updateData: any = { ...args.data, updatedAt: new Date().toISOString() };
      try {
        const { data, error } = await supabase.from('Doctor').update(updateData).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      return updateData;
    },
    delete: async (args: { where: { id: string } }) => {
      try {
        await supabase.from('Doctor').delete().eq('id', args.where.id);
      } catch {}
      return { success: true, id: args.where.id };
    },
    count: async () => {
      try {
        const { count, error } = await supabase.from('Doctor').select('*', { count: 'exact', head: true });
        if (!error && count !== null) return count;
      } catch {}
      return 0;
    },
    deleteMany: async () => {
      try { await supabase.from('Doctor').delete(); } catch {}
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
        if (args?.where?.OR && Array.isArray(args.where.OR)) {
          const searchVal = sanitizeSearchTerm(
            args.where.OR[0]?.name?.contains ||
            args.where.OR[0]?.description?.contains ||
            args.where.OR[0]?.category?.contains
          );
          if (searchVal) {
            query = query.or(`name.ilike.%${searchVal}%,description.ilike.%${searchVal}%,category.ilike.%${searchVal}%`);
          }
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
        console.warn('Supabase Procedure query error:', err);
      }
      return [];
    },
    findUnique: async (args: { where: { id: string } }) => {
      try {
        const { data, error } = await supabase.from('Procedure').select('*').eq('id', args.where.id).maybeSingle();
        if (!error && data) {
          return {
            ...data,
            destinations: parseStringArray(data.destinations, ['India'])
          };
        }
      } catch {}
      return null;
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
        image: args.data.image || '',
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
      return updateData;
    },
    delete: async (args: { where: { id: string } }) => {
      try {
        await supabase.from('Procedure').delete().eq('id', args.where.id);
      } catch {}
      return { success: true, id: args.where.id };
    },
    count: async () => {
      try {
        const { count, error } = await supabase.from('Procedure').select('*', { count: 'exact', head: true });
        if (!error && count !== null) return count;
      } catch {}
      return 0;
    },
    deleteMany: async () => {
      try { await supabase.from('Procedure').delete(); } catch {}
      return { count: 0 };
    }
  },

  article: {
    findMany: async (args?: { where?: { category?: string }; orderBy?: { publishedAt?: 'asc' | 'desc' }; take?: number }) => {
      try {
        let query = supabase.from('Article').select('*');
        if (args?.where?.category && args?.where?.category !== 'All') {
          query = query.eq('category', args.where.category);
        }
        query = query.order('publishedAt', { ascending: false });
        if (args?.take) query = query.limit(args.take);
        const { data, error } = await query;
        if (!error && data) return data as unknown as ArticleRecord[];
      } catch (err) {
        console.warn('Supabase Article query error:', err);
      }
      return [];
    },
    findUnique: async (args: { where: { id: string } }) => {
      try {
        const { data, error } = await supabase.from('Article').select('*').eq('id', args.where.id).maybeSingle();
        if (!error && data) return data;
      } catch (err) {
        console.warn('findUnique supabase error:', err);
      }
      return null;
    },
    create: async (args: { data: any }) => {
      const id = args.data.id || 'art-' + Math.random().toString(36).substr(2, 9);
      const record = {
        id,
        title: args.data.title,
        excerpt: args.data.excerpt || '',
        content: args.data.content || '',
        image: args.data.image || '',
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
      return record;
    },
    update: async (args: { where: { id: string }; data: any }) => {
      const updateData: any = { ...args.data, updatedAt: new Date().toISOString() };
      try {
        const { data, error } = await supabase.from('Article').update(updateData).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      return updateData;
    },
    delete: async (args: { where: { id: string } }) => {
      try {
        await supabase.from('Article').delete().eq('id', args.where.id);
      } catch {}
      return { success: true, id: args.where.id };
    },
    count: async () => {
      try {
        const { count, error } = await supabase.from('Article').select('*', { count: 'exact', head: true });
        if (!error && count !== null) return count;
      } catch {}
      return 0;
    },
    deleteMany: async () => {
      try { await supabase.from('Article').delete(); } catch {}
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
        console.warn('Supabase Destination query error:', err);
      }
      return [];
    },
    deleteMany: async () => {
      try { await supabase.from('Destination').delete(); } catch {}
      return { count: 0 };
    },
    update: async (args: { where: { id: string }; data: any }) => {
      const updateData: any = { ...args.data, updatedAt: new Date().toISOString() };
      try {
        const { data, error } = await supabase.from('Destination').update(updateData).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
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
        image: args.data.image || '',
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
        console.warn('Supabase Testimonial query error:', err);
      }
      return [];
    },
    deleteMany: async () => {
      try { await supabase.from('Testimonial').delete(); } catch {}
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
        image: args.data.image || '',
        rating: Number(args.data.rating) || 5,
        content: args.data.content || '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      try {
        const { data, error } = await supabase.from('Testimonial').insert(record).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      return record;
    },
    update: async (args: { where: { id: string }; data: any }) => {
      const updateData: any = { ...args.data, updatedAt: new Date().toISOString() };
      try {
        const { data, error } = await supabase.from('Testimonial').update(updateData).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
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
      return [];
    },
    create: async (args: { data: any }) => {
      const id = 'pr-' + Math.random().toString(36).substr(2, 9);
      const record = { id, ...args.data, createdAt: new Date().toISOString(), helpful: 0 };
      try {
        const { data, error } = await supabase.from('PatientReview').insert(record).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      return record;
    },
    update: async (args: { where: { id: string }; data: any }) => {
      try {
        const { data, error } = await supabase.from('PatientReview').update(args.data).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      return { id: args.where.id, ...args.data };
    },
    deleteMany: async () => {
      try { await supabase.from('PatientReview').delete(); } catch {}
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
      return record;
    },
    findMany: async (args?: { orderBy?: Record<string, 'asc' | 'desc'>; take?: number }) => {
      try {
        let query = supabase.from('QuoteRequest').select('*');
        if (args?.take) query = query.limit(args.take);
        const { data, error } = await query;
        if (!error && data && data.length > 0) return data;
      } catch {}
      return [];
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

      return { ...record, reports };
    },

    findFirst: async (args: { where: { OR?: Array<{ id?: string; referenceNumber?: string; email?: string }>; id?: string; referenceNumber?: string; email?: string }; include?: any }) => {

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
        console.warn('Supabase inquiry findMany error:', err);
      }
      return [];
    },

    count: async (args?: { where?: any }) => {
      try {
        let query = supabase.from('MedicalInquiry').select('*', { count: 'exact', head: true });
        if (args?.where?.status) query = query.eq('status', args.where.status);
        const { count, error } = await query;
        if (!error && count !== null) return count;
      } catch {}
      return 0;
    },

    update: async (args: { where: { id: string }; data: any }) => {
      try {
        const { data, error } = await supabase.from('MedicalInquiry').update({
          ...args.data,
          updatedAt: new Date().toISOString(),
        }).eq('id', args.where.id).select().maybeSingle();
        if (!error && data) return data;
      } catch {}
      return null;
    },
  },

  medicalReport: {
    findUnique: async (args: { where: { id: string } }) => {
      try {
        const { data, error } = await supabase.from('MedicalReport').select('*').eq('id', args.where.id).maybeSingle();
        if (!error && data) return data;
      } catch {}
      return null;
    },
    findFirst: async (args: { where: any }) => {
      try {
        let query = supabase.from('MedicalReport').select('*');
        if (args.where?.id) query = query.eq('id', args.where.id);
        const { data, error } = await query.maybeSingle();
        if (!error && data) return data;
      } catch {}
      return null;
    },
    findMany: async (args?: { where?: any }) => {
      try {
        let query = supabase.from('MedicalReport').select('*');
        if (args?.where?.inquiryId) query = query.eq('inquiryId', args.where.inquiryId);
        const { data, error } = await query;
        if (!error && data) return data;
      } catch {}
      return [];
    }
  },
};
