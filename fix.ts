/**
 * FIX.TS — Implementace
 *
 * Doplň správnou implementaci místo každého TODO.
 * Kód by měl být funkční, čitelný a bezpečný.
 *
 * LVL1 TODOs jsou povinné.
 * LVL2 TODOs jsou volitelné — dělej je pokud ti zbyde čas.
 */

import fs from 'fs';
import crypto from 'crypto';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// =============================================================================
// FIX 1 — Async čtení souboru
// Kontext: Endpoint vrací obsah souboru nahraného uživatelem
//
// Problém: Aktuální implementace blokuje event loop při čtení velkých souborů.
// =============================================================================

// Původní (špatně):
// app.get('/file', (req, res) => {
//     const content = fs.readFileSync(filePath);
//     res.send(content);
// });

// TODO LVL1: Přepiš funkci tak aby neblokovala event loop.
// Použij fs.promises nebo stream — záleží na tom jak velké soubory očekáváš.

app.get('/file', async (req, res) => {
    const filePath = '/app/uploads/data.txt';

    // TODO: implementuj zde
});


// =============================================================================
// FIX 2 — Parametrizovaný SQL dotaz
// Kontext: Vyhledávání kontaktů podle jména, multi-tenant API
//
// Problém: Aktuální implementace je zranitelná na SQL injection.
// =============================================================================

// Původní (špatně):
// const result = await pool.query(
//     `SELECT * FROM contacts WHERE tenant_id = '${tenantId}' AND name = '${name}'`
// );

// TODO LVL1: Přepiš dotaz tak aby byl bezpečný vůči SQL injection.

async function searchContacts(tenantId: string, name: string) {
    // TODO: implementuj zde
}


// =============================================================================
// FIX 3 — Bezpečné čtení souboru
// Kontext: API endpoint kde uživatel posílá název souboru jako query parametr
//
// Problém: Aktuální implementace umožňuje path traversal útok.
// Uživatel může poslat filename=../../etc/passwd
// =============================================================================

// Původní (špatně):
// app.get('/download', (req, res) => {
//     const filename = req.query.filename;
//     const content = fs.readFileSync(`/app/uploads/${filename}`);
//     res.send(content);
// });

// TODO LVL1: Přepiš endpoint tak aby znemožnil přístup mimo /app/uploads/.

import path from 'path';

const UPLOADS_DIR = '/app/uploads';

app.get('/download', async (req, res) => {
    const filename = req.query.filename as string;

    // TODO: implementuj zde — ověř že výsledná cesta je stále uvnitř UPLOADS_DIR
});


// =============================================================================
// FIX 4 — Bezpečné porovnání tokenů
// Kontext: Endpoint ověřuje API klíč z hlavičky požadavku
//
// Problém: Přímé porovnání řetězců je zranitelné na timing attack.
// =============================================================================

// Původní (špatně):
// if (req.headers['x-api-key'] === process.env.API_KEY) { ... }

// TODO LVL1: Přepiš porovnání tak aby bylo odolné vůči timing útoku.

function verifyApiKey(providedKey: string): boolean {
    const validKey = process.env.API_KEY ?? '';

    // TODO: implementuj zde
}


// =============================================================================
// FIX 5 — Zpracování chyb v async smyčce
// Kontext: Batch operace — odesílání emailů seznamu uživatelů
//
// Problém: Pokud jeden email selže, celá smyčka se zastaví.
// Chceme odeslat co nejvíce emailů i když některé selžou.
// =============================================================================

// Původní (špatně):
// for (const user of users) {
//     await sendEmail(user.email, 'Hello!');  // pokud selže, zbytek se nepošle
// }

interface User {
    id: string;
    email: string;
}

async function sendEmailToAll(users: User[]): Promise<{ sent: string[]; failed: string[] }> {
    const sent: string[] = [];
    const failed: string[] = [];

    // TODO LVL1: Projdi všechny uživatele, pokud sendEmail selže (throw),
    // přidej email do failed a pokračuj dál.
    // Na konci vrať { sent, failed }.

    return { sent, failed };
}

// Pomocná funkce — nepřepisuj
async function sendEmail(email: string, message: string): Promise<void> {
    if (Math.random() < 0.2) throw new Error(`Failed to send to ${email}`);
}


// =============================================================================
// FIX 6 — Konkurentní zpracování
// Kontext: Endpoint načítá data ze tří různých API najednou
//
// Problém: Aktuální implementace volá API sekvenčně — zbytečně pomalé.
// =============================================================================

// Původní (špatně):
// const users    = await fetchUsers();
// const orders   = await fetchOrders();
// const products = await fetchProducts();

async function getDashboardData() {
    // TODO LVL1: Načti users, orders a products paralelně.
    // Pokud jakékoliv volání selže, chceme vědět které — použij vhodnou metodu.

    const users    = await fetchUsers();     // TODO: paralelizuj
    const orders   = await fetchOrders();
    const products = await fetchProducts();

    return { users, orders, products };
}

// Pomocné funkce — nepřepisuj
async function fetchUsers()    { return [{ id: '1', name: 'Alice' }]; }
async function fetchOrders()   { return [{ id: '1', total: 100 }]; }
async function fetchProducts() { return [{ id: '1', name: 'Widget' }]; }


// =============================================================================
// FIX 7 — LVL2: Bezpečné generování tokenu
// Kontext: Reset hesla — generujeme token který pošleme uživateli emailem
//
// Problém: Base64 encoding není kryptograficky bezpečný token,
// a token neexpiruje.
// =============================================================================

// Původní (špatně):
// function generateResetToken(userId: string): string {
//     return Buffer.from(`${userId}:${Date.now()}`).toString('base64');
// }

interface ResetToken {
    token: string;
    expiresAt: Date;
}

// TODO LVL2: Implementuj generateResetToken která:
// - generuje kryptograficky bezpečný náhodný token (crypto.randomBytes)
// - token vyprší za 1 hodinu
// - vrací objekt { token, expiresAt }

function generateResetToken(userId: string): ResetToken {
    // TODO: implementuj zde
}


// =============================================================================
// FIX 8 — LVL2: Race condition v platbě
// Kontext: Dva simultánní požadavky odečtou zůstatek současně
//
// Problém: Pokud uživatel spustí dva požadavky najednou, oba mohou projít
// kontrolou balance a odečíst částku — i když balance nestačí na oba.
// =============================================================================

// Původní (špatně):
// async function processPayment(userId, amount) {
//     const user = await getUser(userId);
//     if (user.balance >= amount) {
//         await deductBalance(userId, amount);  // race condition!
//     }
// }

// TODO LVL2: Přepiš processPayment pomocí SQL transakce s pessimistic lockingem
// (SELECT ... FOR UPDATE) tak aby race condition nemohla nastat.
// Použij pool.query a BEGIN / COMMIT / ROLLBACK.

async function processPayment(userId: string, amount: number): Promise<boolean> {
    // TODO: implementuj zde
    return false;
}
