/**
 * REVIEW.TS — Code Review
 *
 * Projdi každý scénář a do komentářů napiš:
 *   1. Co je zde špatně (nebo podezřelé)?
 *   2. Proč je to problém?
 *   3. Jak bys to opravil?
 *
 * Není nutné opravovat kód přímo zde — stačí slovní popis.
 * U každého scénáře je uveden kontext kde se kód nachází.
 */

// =============================================================================
// SCÉNÁŘ 1
// Kontext: Express.js API endpoint, backend Node.js server
// =============================================================================

import fs from 'fs';
import { execSync } from 'child_process';
import { Pool } from 'pg';

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.get('/file', (req, res) => {
    const filename = req.query.filename;
    const content = fs.readFileSync(`/app/uploads/${filename}`);
    res.send(content);
});

// Co je zde špatně?
// 1.
// 2.
// 3.


// =============================================================================
// SCÉNÁŘ 2
// Kontext: Utility funkce volaná z více míst v aplikaci, Node.js backend
// =============================================================================

function processLargeFile(filePath: string): string {
    const content = fs.readFileSync(filePath, 'utf-8');
    const lines = content.split('\n');
    let result = '';
    for (const line of lines) {
        result += line.trim() + '\n';
    }
    return result;
}

// Co je zde špatně?
// 1.
// 2.
// 3.


// =============================================================================
// SCÉNÁŘ 3
// Kontext: Node.js server, endpoint volaný tisíckrát za hodinu
// =============================================================================

app.get('/status', (req, res) => {
    const result = execSync('ps aux | grep node');
    res.send(result.toString());
});

// Co je zde špatně?
// 1.
// 2.
// 3.


// =============================================================================
// SCÉNÁŘ 4
// Kontext: Přihlašovací endpoint, uživatel posílá { username, password }
// =============================================================================

app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    const result = await pool.query(
        `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`
    );

    if (result.rows.length > 0) {
        res.json({ success: true, user: result.rows[0] });
    } else {
        res.json({ success: false });
    }
});

// Co je zde špatně?
// 1.
// 2.
// 3.


// =============================================================================
// SCÉNÁŘ 5
// Kontext: Multi-tenant SaaS API, každý tenant má své záznamy
// =============================================================================

app.get('/contacts', async (req, res) => {
    const tenantId = req.headers['x-tenant-id'];
    const search = req.query.search;

    const result = await pool.query(
        `SELECT * FROM contacts WHERE tenant_id = $1 AND name ILIKE '%${search}%'`,
        [tenantId]
    );

    res.json(result.rows);
});

// Co je zde špatně?
// 1.
// 2.
// 3.


// =============================================================================
// SCÉNÁŘ 6
// Kontext: Funkce zpracovávající platby, volána z frontendu přes API
// =============================================================================

async function processPayment(userId: string, amount: number): Promise<void> {
    const user = await getUser(userId);

    if (user.balance >= amount) {
        await deductBalance(userId, amount);
        await createTransaction(userId, amount);
        await sendConfirmationEmail(userId, amount);
    }
}

// Co je zde špatně?
// 1.
// 2.
// 3.


// =============================================================================
// SCÉNÁŘ 7
// Kontext: Utility na generování tokenů pro reset hesla
// =============================================================================

function generateResetToken(userId: string): string {
    const token = Buffer.from(`${userId}:${Date.now()}`).toString('base64');
    return token;
}

// Co je zde špatně?
// 1.
// 2.
// 3.


// =============================================================================
// SCÉNÁŘ 8
// Kontext: WebSocket server, každý klient se připojí a poslouchá eventy
// =============================================================================

const clients: WebSocket[] = [];

wss.on('connection', (ws) => {
    clients.push(ws);

    ws.on('message', (message) => {
        const data = JSON.parse(message.toString());
        clients.forEach(client => client.send(JSON.stringify(data)));
    });
});

// Co je zde špatně?
// 1.
// 2.
// 3.


// =============================================================================
// SCÉNÁŘ 9 — LVL2
// Kontext: Cache implementace, volaná z velmi frekventovaného endpointu
// =============================================================================

const cache: Record<string, any> = {};

async function getCachedData(key: string, fetchFn: () => Promise<any>): Promise<any> {
    if (cache[key]) {
        return cache[key];
    }

    const data = await fetchFn();
    cache[key] = data;
    return data;
}

// Co je zde špatně?
// 1.
// 2.
// 3.


// =============================================================================
// SCÉNÁŘ 10 — LVL2
// Kontext: Rate limiting middleware, chrání API před přetížením
// =============================================================================

const requestCounts: Record<string, number> = {};

function rateLimiter(req: any, res: any, next: any) {
    const ip = req.ip;

    if (!requestCounts[ip]) {
        requestCounts[ip] = 0;
    }

    requestCounts[ip]++;

    if (requestCounts[ip] > 100) {
        res.status(429).send('Too many requests');
        return;
    }

    next();
}

// Co je zde špatně?
// 1.
// 2.
// 3.
