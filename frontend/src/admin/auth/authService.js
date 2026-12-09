/**
 * Authentication layer for the admin panel.
 *
 * ⚠️  DEMO IMPLEMENTATION — there is no real server behind this.
 * Replace the body of each async function below with a call to YOUR backend
 * (fetch / axios / your auth SDK). The UI only depends on these signatures:
 *
 *   login(email, password)  -> Promise<boolean>   true = accepted, false = wrong credentials
 *   register(details)       -> Promise<void>      throw an Error to show a failure message
 *   requestPasswordReset()  -> Promise<void>
 *   loginWithProvider()     -> Promise<void>
 *
 * Session helpers (isSignedIn / startSession / endSession) only remember a flag
 * in the browser. For production, store and verify a real token / cookie instead.
 */

export const DEMO_EMAIL = 'alina.mclourd@architect.com';
export const DEMO_PASSWORD = 'demo1234';

const SESSION_KEY = 'architect-auth';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Check an email + password. Return true when the credentials are valid. */
export async function login(email, password) {
  await wait(850);
  return email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;
}

/** Create an account. `details` = { name, email, password }. */
// eslint-disable-next-line no-unused-vars
export async function register(details) {
  await wait(850);
}

/** Send a password-reset email. */
// eslint-disable-next-line no-unused-vars
export async function requestPasswordReset(email) {
  await wait(850);
}

/** Sign in with a social provider: 'google' | 'office'. */
// eslint-disable-next-line no-unused-vars
export async function loginWithProvider(provider) {
  await wait(900);
}

/* ---------------------------- session flag ---------------------------- */

export function isSignedIn() {
  try {
    return localStorage.getItem(SESSION_KEY) === '1' || sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

/** remember = true keeps the user signed in after the browser closes. */
export function startSession(remember) {
  try {
    (remember ? localStorage : sessionStorage).setItem(SESSION_KEY, '1');
  } catch {
    /* storage unavailable */
  }
}

export function endSession() {
  try {
    localStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(SESSION_KEY);
  } catch {
    /* storage unavailable */
  }
}
