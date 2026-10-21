/**
 * Shared row-to-card mapping for public profile lists.
 *
 * The landing Community section and the full community directory must return
 * exactly the same shape, so the frontend can reuse CreatorProfileCard without
 * branching on which endpoint supplied the data.
 */

/**
 * Account bio first, then the bio/tagline from the first hero block in the
 * user's modular profile. Malformed JSON falls back to no bio, which lets the
 * card render its own placeholder.
 *
 * @param {unknown} bio          users.bio
 * @param {unknown} contentData  user_content.data for key 'modular_profile'
 * @returns {string|null}
 */
export function resolvePublicBio(bio, contentData) {
  const accountBio = typeof bio === 'string' && bio.trim() ? bio.trim() : null;
  if (accountBio || !contentData) return accountBio;

  try {
    const content = typeof contentData === 'string' ? JSON.parse(contentData) : contentData;
    const tabs = Array.isArray(content?.tabs) ? content.tabs : [];

    for (const tab of tabs) {
      const blocks = Array.isArray(tab?.blocks) ? tab.blocks : [];
      const hero = blocks.find((block) => block?.type === 'hero');
      const data = hero?.data;

      if (typeof data?.bio === 'string' && data.bio.trim()) {
        return data.bio.trim();
      }
      if (typeof data?.tagline === 'string' && data.tagline.trim()) {
        return data.tagline.trim();
      }
    }
  } catch {
    // Ignore malformed profile JSON: the card shows its placeholder instead.
  }

  return null;
}

/**
 * @param {object} row  Row selected with PUBLIC_PROFILE_COLUMNS.
 * @returns {object}    Shape consumed by CreatorProfileCard.
 */
export function toPublicProfile(row) {
  const bio = resolvePublicBio(row.bio, row.content_data);

  return {
    username: row.username,
    displayName: row.display_name,
    avatarUrl: row.avatar_url,
    bio,
    headline: bio,
    templateSlug: row.template_slug,
    createdAt: row.created_at,
  };
}

/** Columns expected by toPublicProfile, including uc.data AS content_data. */
export const PUBLIC_PROFILE_COLUMNS = `
  u.username, u.display_name, u.avatar_url, u.bio, u.template_slug, u.created_at,
  uc.data AS content_data
`;
