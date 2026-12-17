/* ============================================================
   DEMO STORAGE — persistence layer
   
   PROTOTYPE MODE (default): uses localStorage.
   PRODUCTION MODE: set window.ENGEL_API_MODE = true before
   this script loads, and addEnquiry() will POST to the PHP API.
   
   Only addEnquiry() changes between modes. All other methods
   (getEnquiries, updateEnquiry, etc.) are admin-demo-only and
   are replaced by PHP controllers in production.
   ============================================================ */
(function () {
  'use strict';

  const KEYS = {
    enquiries: 'engel_demo_enquiries',
    adminSession: 'engel_demo_admin_session',
    language: 'engel_language'
  };

  // Set window.ENGEL_API_MODE = true in a <script> tag BEFORE this file
  // to enable the production PHP API path.
  const API_MODE = window.ENGEL_API_MODE === true;
  const API_BASE = window.ENGEL_API_BASE || '/api';

  const DemoStorage = {

    /* ==========================================================
       ENQUIRIES — CREATE
       ----------------------------------------------------------
       THIS IS THE METHOD YOU REPLACE IN PRODUCTION.
       Prototype: saves to localStorage, returns a fake object.
       Production: POSTs to PHP, returns the server response.
       ========================================================== */
    async addEnquiry(data) {
      // ---------- PRODUCTION (PHP API) ----------
      if (API_MODE) {
        const res = await fetch(API_BASE + '/enquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service: data.service || 'general',
            name: data.name || '',
            email: data.email || '',
            phone: data.phone || '',
            summary: data.summary || '',
            payload: data.payload || {}
          })
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err.message || 'Enquiry submission failed');
        }
        return res.json(); // { id, reference, status, createdAt, ... }
      }

      // ---------- PROTOTYPE (localStorage) ----------
      const list = this.getEnquiries();
      const ref = this.generateRef(data.service || 'GEN');
      const enquiry = Object.assign({
        id: 'enq_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8),
        reference: ref,
        createdAt: new Date().toISOString(),
        status: 'new',
        notes: [],
        demo: true
      }, data);
      list.unshift(enquiry);
      this.saveEnquiries(list);
      return enquiry;
    },

    /* ==========================================================
       ENQUIRIES — READ / UPDATE (admin demo only)
       In production these are replaced by PHP controllers.
       ========================================================== */
    getEnquiries() {
      try {
        const raw = localStorage.getItem(KEYS.enquiries);
        return raw ? JSON.parse(raw) : [];
      } catch (e) { return []; }
    },

    saveEnquiries(list) {
      localStorage.setItem(KEYS.enquiries, JSON.stringify(list));
    },

    updateEnquiry(id, patch) {
      const list = this.getEnquiries();
      const idx = list.findIndex(e => e.id === id);
      if (idx === -1) return null;
      list[idx] = Object.assign({}, list[idx], patch);
      this.saveEnquiries(list);
      return list[idx];
    },

    addNote(id, text) {
      const list = this.getEnquiries();
      const idx = list.findIndex(e => e.id === id);
      if (idx === -1) return null;
      list[idx].notes = list[idx].notes || [];
      list[idx].notes.push({ text, at: new Date().toISOString() });
      this.saveEnquiries(list);
      return list[idx];
    },

    resetDemoData() {
      localStorage.removeItem(KEYS.enquiries);
      localStorage.removeItem(KEYS.adminSession);
      this.seedSampleData();
    },

    generateRef(prefix) {
      const p = String(prefix).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3).padEnd(3, 'X');
      const n = Math.floor(100000 + Math.random() * 900000);
      return `ENG-${p}-${n}`;
    },

    /* ==========================================================
       ADMIN SESSION (demo only — replaced by PHP sessions)
       ========================================================== */
    isAdminLoggedIn() {
      return localStorage.getItem(KEYS.adminSession) === 'true';
    },
    adminLogin() { localStorage.setItem(KEYS.adminSession, 'true'); },
    adminLogout() { localStorage.removeItem(KEYS.adminSession); },

    /* ==========================================================
       SEED SAMPLE DEMO DATA (prototype only)
       ========================================================== */
    seedSampleData() {
      if (this.getEnquiries().length > 0) return;
      const now = Date.now();
      const samples = [
        { service: 'airport-assistance', name: 'Amina Diallo', email: 'amina.d@example.com', phone: '+254 700 000 001', status: 'new', daysAgo: 1, summary: 'Arrival assistance — JKIA, 12 March', payload: { direction: 'arrival', airport: 'JKIA', flight: 'KQ101', passengers: 2 } },
        { service: 'property-assistance', name: 'James Mwangi', email: 'j.mwangi@example.com', phone: '+254 700 000 002', status: 'in-progress', daysAgo: 3, summary: 'Apartment — Kilimani, KES 50k–100k', payload: { propertyType: 'Apartment', budget: 'KES 50,000–100,000', location: 'Kilimani' } },
        { service: 'car-rental', name: 'Sofia Rossi', email: 'sofia.r@example.com', phone: '+39 320 000 000', status: 'new', daysAgo: 0, summary: 'SUV rental — 5 days, self-drive', payload: { category: 'SUV', startDate: '2025-04-10', endDate: '2025-04-15' } },
        { service: 'medical-assistance', name: 'Peter Otieno', email: 'p.otieno@example.com', phone: '+254 700 000 004', status: 'completed', daysAgo: 8, summary: 'Appointment coordination — Nairobi', payload: { assistanceType: 'Appointment coordination', urgency: 'Routine' } },
        { service: 'parcel-delivery', name: 'Claire Dubois', email: 'claire.d@example.com', phone: '+33 6 00 00 00 00', status: 'in-progress', daysAgo: 5, summary: 'Parcel — Paris to Nairobi', payload: { fromCountry: 'France', toCountry: 'Kenya' } },
        { service: 'kenya-experience', name: 'Parent — M. Bongo', email: 'parent.b@example.com', phone: '+241 00 00 00 00', status: 'new', daysAgo: 2, summary: 'Youth programme — 14 days, 1 participant', payload: { duration: '14 days', participants: 1 } }
      ];
      const list = samples.map((s, i) => {
        const created = new Date(now - s.daysAgo * 86400000 - i * 3600000).toISOString();
        return {
          id: 'enq_sample_' + i,
          reference: this.generateRef(s.service),
          service: s.service,
          name: s.name,
          email: s.email,
          phone: s.phone,
          status: s.status,
          summary: s.summary,
          payload: s.payload,
          createdAt: created,
          notes: s.status !== 'new' ? [{ text: 'Sample demonstration note.', at: created }] : [],
          demo: true
        };
      });
      this.saveEnquiries(list);
    }
  };

  window.DemoStorage = DemoStorage;
  DemoStorage.seedSampleData();
})();