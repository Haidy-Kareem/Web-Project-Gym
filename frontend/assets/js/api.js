// api.js - owner: Member 5. The only file that calls fetch().
// Every failure is thrown as { message, status, field }.
// status 0 means the server could not be reached or took too long.
const API_BASE = '/api';
const API_TIMEOUT = 8000;

async function request(method, path, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), API_TIMEOUT);
  try {
    const response = await fetch(API_BASE + path, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || data === null) {
      throw {
        message: data?.error || 'The server sent an unexpected answer.',
        status: response.status,
        field: data?.field || null,
      };
    }
    return data;
  } catch (error) {
    if (error.status !== undefined) throw error;
    const message = error.name === 'AbortError' ? 'The server took too long to answer.' : 'Could not reach the server.';
    throw { message, status: 0, field: null };
  } finally {
    clearTimeout(timer);
  }
}

const getJSON = (path) => request('GET', path);
const postJSON = (path, body) => request('POST', path, body);
const putJSON = (path, body) => request('PUT', path, body);
const delJSON = (path) => request('DELETE', path);
