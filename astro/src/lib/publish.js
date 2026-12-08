// Scheduled publication: a post is published from the day in its front matter `date` (UTC), not before. A post queued with a
// future date is committed and merged but left out of every page, list, feed, sitemap and search until that day; the daily
// run of astro-deploy.yml rebuilds the site on that day. PUBLISH_DATE=YYYY-MM-DD pretends today is that day (to try it).

/** Today as YYYY-MM-DD (UTC), or the day forced with PUBLISH_DATE. */
export const today = () => process.env.PUBLISH_DATE ?? new Date().toISOString().slice(0, 10);

/** Whether a post dated `date` (a Date or «YYYY-MM-DD») is out on `day`. @param {Date | string} date @param {string} [day] */
export const isPublished = (date, day = today()) => new Date(date).toISOString().slice(0, 10) <= day;
