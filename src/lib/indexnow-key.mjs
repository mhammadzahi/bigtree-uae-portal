/**
 * IndexNow key for bigtree.ae. Public by design: the key file served at
 * /<key>.txt only proves the site owns the key. Shared by that route
 * (app/<key>.txt, whose folder name must match), scripts/indexnow.mjs and the
 * production smoke test. Plain JavaScript so the Node scripts can import it.
 */
export const INDEXNOW_KEY = "c03f8a54a085bede208bf504394dd956";
