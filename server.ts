import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  createAchievement,
  createInquiry,
  deleteAchievement,
  hasRecentDuplicateInquiry,
  listAchievements,
  listInquiries,
  syncAdminUser,
  updateInquiryStatus,
} from './src/db/queries.ts';
import {
  achievementSchema,
  inquirySchema,
  inquiryStatusUpdateSchema,
} from './src/lib/validation.ts';
import {
  requireAdmin,
  requireAuth,
  type AuthRequest,
} from './src/middleware/auth.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.set('trust proxy', 1);

// Security response headers (iframe-safe for preview and production hosting)
app.use((_req: Request, res: Response, next: NextFunction) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  res.setHeader('X-XSS-Protection', '0');
  next();
});

app.use(express.json({ limit: '2.5mb' }));

// Sliding-window IP rate limiter for public inquiry submissions
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const inquiryRateBucket = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (inquiryRateBucket.get(ip) ?? []).filter((t) => t > windowStart);

  if (timestamps.length >= RATE_LIMIT_MAX) {
    inquiryRateBucket.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  inquiryRateBucket.set(ip, timestamps);

  // Prevent unbounded memory growth
  if (inquiryRateBucket.size > 2000) {
    for (const [key, list] of inquiryRateBucket.entries()) {
      const fresh = list.filter((t) => t > windowStart);
      if (fresh.length === 0) {
        inquiryRateBucket.delete(key);
      } else {
        inquiryRateBucket.set(key, fresh);
      }
    }
  }
  return false;
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

// Public endpoint: submit student inquiry & free demo booking
app.post('/api/inquiries', async (req: Request, res: Response) => {
  try {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        error: 'Too many inquiries submitted from this connection. Please wait a few minutes or call +91 79903 30033.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid request payload.' });
      return;
    }

    // Honeypot check: bots filling hidden "website" field are rejected
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ error: 'Unable to validate your submission.' });
      return;
    }

    // Timing check: reject automated instant submissions under 1.2 seconds
    if (typeof body.formStartedAt === 'number') {
      const elapsed = Date.now() - body.formStartedAt;
      if (elapsed >= 0 && elapsed < 1200) {
        res.status(400).json({
          error: 'Please take a moment to review your inquiry details before submitting.',
        });
        return;
      }
    }

    const parsed = inquirySchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      res.status(400).json({
        error: 'Please check the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const duplicate = await hasRecentDuplicateInquiry(
      parsed.data.contactNumber,
      parsed.data.studentName,
    );
    if (duplicate) {
      res.status(409).json({
        error:
          'We already received an inquiry for this student recently. Our team will reach out shortly, or you may call +91 79903 30033 directly.',
      });
      return;
    }

    const saved = await createInquiry(parsed.data);
    res.status(201).json({
      id: saved.id,
      createdAt: saved.createdAt,
      message: 'Your inquiry has been received successfully. Our team will contact you shortly.',
    });
  } catch (error: unknown) {
    console.error('POST /api/inquiries error:', error);
    const message =
      error instanceof Error
        ? error.message
        : 'Unable to submit your inquiry right now. Please try again later.';
    res.status(500).json({ error: message });
  }
});

// Public endpoint: read-only institute achievement gallery (no PII)
app.get('/api/achievements', async (_req: Request, res: Response) => {
  try {
    const items = await listAchievements();
    res.json({ achievements: items });
  } catch (error: unknown) {
    console.error('GET /api/achievements error:', error);
    res.status(500).json({ error: 'Unable to load achievement gallery.' });
  }
});

// Protected admin endpoints (Firebase Auth + verified admin email only)
app.get('/api/admin/me', requireAuth, requireAdmin, async (req: AuthRequest, res: Response) => {
  try {
    const uid = req.user!.uid;
    const email = req.user!.email ?? '';
    await syncAdminUser(uid, email);
    res.json({ email, role: 'admin' });
  } catch (error: unknown) {
    console.error('GET /api/admin/me error:', error);
    res.status(500).json({ error: 'Unable to verify administrator session.' });
  }
});

app.get(
  '/api/admin/inquiries',
  requireAuth,
  requireAdmin,
  async (_req: AuthRequest, res: Response) => {
    try {
      const rows = await listInquiries();
      res.json({ inquiries: rows });
    } catch (error: unknown) {
      console.error('GET /api/admin/inquiries error:', error);
      res.status(500).json({ error: 'Unable to load inquiries.' });
    }
  },
);

app.patch(
  '/api/admin/inquiries/:id',
  requireAuth,
  requireAdmin,
  async (req: AuthRequest, res: Response) => {
    try {
      const id = Number.parseInt(String(req.params.id), 10);
      if (!Number.isFinite(id) || id <= 0) {
        res.status(400).json({ error: 'Invalid inquiry ID.' });
        return;
      }

      const parsed = inquiryStatusUpdateSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: 'Invalid inquiry status value.' });
        return;
      }

      const updated = await updateInquiryStatus(id, parsed.data.status);
      if (!updated) {
        res.status(404).json({ error: 'Inquiry not found.' });
        return;
      }

      res.json({ inquiry: updated });
    } catch (error: unknown) {
      console.error('PATCH /api/admin/inquiries/:id error:', error);
      res.status(500).json({ error: 'Unable to update inquiry status.' });
    }
  },
);

app.post(
  '/api/admin/achievements',
  requireAuth,
  requireAdmin,
  async (req: AuthRequest, res: Response) => {
    try {
      const parsed = achievementSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({
          error: parsed.error.issues[0]?.message ?? 'Invalid achievement payload.',
        });
        return;
      }

      const created = await createAchievement({
        title: parsed.data.title,
        category: parsed.data.category,
        academicYear: parsed.data.academicYear,
        description: parsed.data.description,
        imageDataUrl: parsed.data.imageDataUrl || undefined,
      });

      res.status(201).json({ achievement: created });
    } catch (error: unknown) {
      console.error('POST /api/admin/achievements error:', error);
      res.status(500).json({ error: 'Unable to save achievement item.' });
    }
  },
);

app.delete(
  '/api/admin/achievements/:id',
  requireAuth,
  requireAdmin,
  async (req: AuthRequest, res: Response) => {
    try {
      const id = Number.parseInt(String(req.params.id), 10);
      if (!Number.isFinite(id) || id <= 0) {
        res.status(400).json({ error: 'Invalid achievement ID.' });
        return;
      }

      const deleted = await deleteAchievement(id);
      if (!deleted) {
        res.status(404).json({ error: 'Achievement item not found.' });
        return;
      }

      res.json({ deleted: true });
    } catch (error: unknown) {
      console.error('DELETE /api/admin/achievements/:id error:', error);
      res.status(500).json({ error: 'Unable to delete achievement item.' });
    }
  },
);

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MENTOR+ server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start MENTOR+ server:', err);
  process.exit(1);
});
