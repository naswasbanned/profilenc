import { Router } from 'express';
import { query } from '../config/db.js';
import {
  PUBLIC_PROFILE_COLUMNS,
  toPublicProfile,
} from '../lib/publicProfile.js';

const router = Router();

/**
 * GET /api/templates
 * Public — list all available templates.
 */
router.get('/', async (_req, res) => {
  try {
    const { rows } = await query(
      'SELECT slug, name, description, preview_url FROM templates ORDER BY id'
    );
    res.json(rows);
  } catch (err) {
    console.error('Templates list error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/templates/featured/profiles
 * Public — returns up to 12 public profiles for the landing page.
 * NOTE: Must be defined BEFORE /:slug route to prevent Express shadowing.
 */
router.get('/featured/profiles', async (_req, res) => {
  try {
    const { rows } = await query(
      `SELECT ${PUBLIC_PROFILE_COLUMNS}
       FROM users u
       LEFT JOIN user_content uc ON uc.user_id = u.id AND uc.key = 'modular_profile'
       WHERE u.is_public = true
       ORDER BY u.created_at DESC
       LIMIT 12`
    );

    res.json(rows.map(toPublicProfile));
  } catch (err) {
    console.error('Featured profiles error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

/**
 * GET /api/templates/:slug
 * Public — get full template detail (theme + sections + content).
 */
router.get('/:slug', async (req, res) => {
  try {
    const { rows } = await query(
      'SELECT slug, name, description, preview_url, theme, sections, content FROM templates WHERE slug = $1',
      [req.params.slug]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Template not found' });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error('Template GET error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
