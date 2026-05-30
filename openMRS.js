'use strict';
let _config = null;
function configure(config) {
  if (!config.baseUrl || !config.username || !config.password) {
    throw new Error('[OpenMRS] configure() requires baseUrl, username, and password.');
  }
  _config = {
    baseUrl: config.baseUrl.replace(/\/$/, ''),
    username: config.username,
    password: config.password,
    locationUUID: config.locationUUID || null,
    providerUUID: config.providerUUID || null,
    encounterTypeUUID: config.encounterTypeUUID || null
  };
}
function isConfigured() { return _config !== null; }
function buildHeaders() {
  const credentials = btoa(`${_config.username}:${_config.password}`);
  return {
    'Authorization': `Basic ${credentials}`,
    'Content-Type': 'application/fhir+json',
    'Accept': 'application/fhir+json'
  };
}
async function fhirRequest(method, path, body) {
  const url = `${_config.baseUrl}/ws/fhir2/R4/${path}`;
  const options = { method, headers: buildHeaders() };
  if (body) options.body = JSON.stringify(body);
  const response = await fetch(url, options);
  if (!response.ok) {
    const text = await response.text().catch(() => '');
    throw new Error(`[OpenMRS] ${method} ${path} failed — HTTP ${response.status}: ${text}`);
  }
  return response.json();
}
const OpenMRS = { configure, isConfigured };
if (typeof module !== 'undefined' && module.exports) { module.exports = OpenMRS; } else { window.OpenMRS = OpenMRS; }