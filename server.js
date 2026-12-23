const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const PYTHON_API_URL = (process.env.PYTHON_API_URL || '').trim();

app.use(cors());
app.use(express.json());

const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'migration_system',
    connectTimeout: 15000,
    ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : undefined
};

// Папка со статическими файлами фронтенда рядом с server.js (или через FRONTEND_DIR)
const frontendDir = process.env.FRONTEND_DIR
    ? path.resolve(process.env.FRONTEND_DIR)
    : path.join(__dirname, 'wwwroot');

app.use(express.static(frontendDir));

app.get('/', (req, res) => {
    res.sendFile(path.join(frontendDir, 'index.html'));
});

// Токены сессий администратора (в памяти процесса)
const adminTokens = new Map();
const ADMIN_TOKEN_TTL_MS = 1000 * 60 * 60 * 12; // 12 часов

function issueAdminToken(email) {
    const token = crypto.randomBytes(32).toString('hex');
    adminTokens.set(token, { email, expiresAt: Date.now() + ADMIN_TOKEN_TTL_MS });
    return token;
}

function requireAdmin(req, res, next) {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
        return res.status(401).json({ success: false, error: 'Требуется вход администратора' });
    }
    const session = adminTokens.get(token);
    if (!session || session.expiresAt < Date.now()) {
        adminTokens.delete(token);
        return res.status(401).json({ success: false, error: 'Сессия истекла, войдите снова' });
    }
    req.admin = session;
    next();
}

function hashPassword(password) {
    return new Promise((resolve, reject) => {
        const salt = crypto.randomBytes(16).toString('hex');
        crypto.pbkdf2(String(password), salt, 1000, 64, 'sha512', (err, derivedKey) => {
            if (err) return reject(err);
            resolve(`${salt}:${derivedKey.toString('hex')}`);
        });
    });
}

function verifyPassword(password, storedHash) {
    return new Promise((resolve, reject) => {
        if (!storedHash) return resolve(false);
        if (!storedHash.includes(':')) {
            return resolve(String(password) === String(storedHash));
        }
        const [salt, key] = storedHash.split(':');
        crypto.pbkdf2(String(password), salt, 1000, 64, 'sha512', (err, derivedKey) => {
            if (err) return reject(err);
            resolve(key === derivedKey.toString('hex'));
        });
    });
}

function sanitizeUser(userRow) {
    if (!userRow) return null;
    return {
        id: userRow.id,
        full_name: userRow.full_name,
        email: userRow.email,
        phone: userRow.phone,
        role: userRow.role
    };
}

// Проверка здоровья сервиса для Render и быстрой диагностики
app.get('/api/health', async (req, res) => {
    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        await connection.execute('SELECT 1');
        return res.json({ success: true, db: 'connected' });
    } catch (error) {
        return res.status(500).json({ success: false, db: 'error', error: error.message });
    } finally {
        if (connection) {
            try { await connection.end(); } catch (_) {}
        }
    }
});

// 1. РЕГИСТРАЦИЯ + СОЗДАНИЕ ЗАЯВКИ
app.post('/api/register-and-apply', async (req, res) => {
    const { fullName, email, phone, password, passport, serviceType, region } = req.body || {};
    if (!fullName || !email || !password) {
        return res.status(400).json({
            success: false,
            error: 'Укажите ФИО, email и пароль'
        });
    }

    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        await connection.beginTransaction();

        const [existing] = await connection.execute('SELECT id FROM users WHERE email = ?', [email]);
        let userId;
        if (existing.length > 0) {
            userId = existing[0].id;
        } else {
            const hashedPassword = await hashPassword(password);
            const [userResult] = await connection.execute(
                'INSERT INTO users (full_name, email, phone, password, role) VALUES (?, ?, ?, ?, ?)',
                [fullName, email, phone || null, hashedPassword, 'applicant']
            );
            userId = userResult.insertId;
        }

        const appNumber = 'TJ-' + Math.floor(100000 + Math.random() * 900000);
        const defaultNotification = 'Заявка принята в базу данных ведомства и направлена на проверку.';

        await connection.execute(
            'INSERT INTO applications (app_number, user_id, passport, service_type, region, notification) VALUES (?, ?, ?, ?, ?, ?)',
            [
                appNumber,
                userId,
                passport || '',
                serviceType || 'Регистрация',
                region || 'Душанбе',
                defaultNotification
            ]
        );

        await connection.commit();
        return res.json({
            success: true,
            message: 'Успешно!',
            userId,
            appNumber
        });
    } catch (error) {
        if (connection) {
            try { await connection.rollback(); } catch (_) {}
        }
        console.error('ПОДРОБНАЯ ОШИБКА MYSQL:', error);
        return res.status(500).json({
            success: false,
            error: 'Ошибка при сохранении данных в БД'
        });
    } finally {
        if (connection) {
            try { await connection.end(); } catch (_) {}
        }
    }
});

// 2. ВХОД В ЛИЧНЫЙ КАБИНЕТ
app.post('/api/login', async (req, res) => {
    const { email, password } = req.body || {};
    if (!email || !password) {
        return res.status(400).json({ success: false, error: 'Укажите email и пароль' });
    }

    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        const [users] = await connection.execute('SELECT * FROM users WHERE email = ?', [email]);
        if (users.length > 0) {
            const user = users[0];
            const isMatch = await verifyPassword(password, user.password);
            if (isMatch) {
                return res.json({ success: true, user: sanitizeUser(user) });
            }
        }
        return res.status(401).json({ success: false, error: 'Неверный email или пароль' });
    } catch (error) {
        console.error('Ошибка входа:', error);
        return res.status(500).json({ success: false, error: 'Ошибка сервера' });
    } finally {
        if (connection) {
            try { await connection.end(); } catch (_) {}
        }
    }
});

// 3. ПОЛУЧЕНИЕ ДАННЫХ ДЛЯ ЛИЧНОГО КАБИНЕТА
app.get('/api/user-data', async (req, res) => {
    const email = (req.query.email || '').trim();
    if (!email) {
        return res.status(400).json({ success: false, error: 'Email обязателен' });
    }

    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        const [users] = await connection.execute(
            'SELECT id, full_name, email, phone, role FROM users WHERE email = ?',
            [email]
        );
        if (users.length === 0) {
            return res.json({ success: false, message: 'Пользователь не найден' });
        }

        const user = users[0];
        const [apps] = await connection.execute(
            'SELECT * FROM applications WHERE user_id = ? ORDER BY created_at DESC',
            [user.id]
        );
        return res.json({ success: true, user, applications: apps });
    } catch (error) {
        console.error('Ошибка получения данных пользователя:', error);
        return res.status(500).json({ success: false, error: 'Ошибка сервера' });
    } finally {
        if (connection) {
            try { await connection.end(); } catch (_) {}
        }
    }
});

// 4. ВХОД ДЛЯ АДМИНИСТРАТОРА
app.post('/api/admin/login', async (req, res) => {
    const { email, password } = req.body || {};
    if (!email || !password) {
        return res.status(400).json({ success: false, error: 'Укажите email и пароль' });
    }

    const envAdminEmail = (process.env.ADMIN_EMAIL || '').trim();
    const envAdminPassword = process.env.ADMIN_PASSWORD || '';
    if (envAdminEmail && envAdminPassword && email === envAdminEmail && password === envAdminPassword) {
        const token = issueAdminToken(email);
        return res.json({
            success: true,
            token,
            user: { email, role: 'admin', full_name: 'Администратор' }
        });
    }

    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        const [users] = await connection.execute(
            'SELECT * FROM users WHERE email = ? AND role = "admin"',
            [email]
        );
        if (users.length > 0) {
            const user = users[0];
            const isMatch = await verifyPassword(password, user.password);
            if (isMatch) {
                const token = issueAdminToken(user.email);
                return res.json({ success: true, token, user: sanitizeUser(user) });
            }
            return res.status(403).json({ success: false, error: 'Доступ запрещен. Неверный пароль.' });
        }
        return res.status(403).json({
            success: false,
            error: 'Доступ запрещен. Учетная запись не является администратором.'
        });
    } catch (error) {
        console.error('Ошибка входа админа:', error);
        return res.status(500).json({ success: false, error: 'Ошибка сервера' });
    } finally {
        if (connection) {
            try { await connection.end(); } catch (_) {}
        }
    }
});

// 5. ПОЛУЧЕНИЕ ВСЕХ ЗАЯВОК ДЛЯ АДМИН-ПАНЕЛИ
app.get('/api/admin/applications', requireAdmin, async (req, res) => {
    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        const [apps] = await connection.execute(`
            SELECT
                a.id AS app_id,
                a.app_number,
                a.passport,
                a.service_type,
                a.region,
                a.status,
                a.notification,
                a.created_at,
                u.full_name AS applicant_name,
                u.email AS applicant_email,
                u.phone AS applicant_phone
            FROM applications a
            JOIN users u ON a.user_id = u.id
            ORDER BY a.created_at DESC
        `);
        return res.json({ success: true, applications: apps });
    } catch (error) {
        console.error('Ошибка получения всех заявок:', error);
        return res.status(500).json({ success: false, error: 'Ошибка сервера' });
    } finally {
        if (connection) {
            try { await connection.end(); } catch (_) {}
        }
    }
});

// 6. ОБНОВЛЕНИЕ СТАТУСА ЗАЯВКИ
app.patch('/api/admin/applications/:id/status', requireAdmin, async (req, res) => {
    const appId = Number(req.params.id);
    const { status, notification } = req.body || {};
    if (!appId || !status) {
        return res.status(400).json({ success: false, error: 'Укажите ID заявки и новый статус' });
    }

    let connection;
    try {
        connection = await mysql.createConnection(dbConfig);
        await connection.execute(
            'UPDATE applications SET status = ?, notification = ? WHERE id = ?',
            [status, notification || '', appId]
        );
        return res.json({ success: true, message: 'Статус заявки успешно обновлен' });
    } catch (error) {
        console.error('Ошибка обновления статуса:', error);
        return res.status(500).json({ success: false, error: 'Не удалось обновить статус' });
    } finally {
        if (connection) {
            try { await connection.end(); } catch (_) {}
        }
    }
});

// 7. ПРОКСИ К PYTHON-МОДУЛЮ (С БЕЗОПАСНЫМ ФОЛБЭКОМ ДЛЯ ДЕМО)
async function forwardToPython(endpoint, options = {}) {
    if (!PYTHON_API_URL) {
        return {
            status: 503,
            data: {
                success: false,
                demo_fallback: true,
                error: 'Python-сервис не подключён в облаке'
            }
        };
    }
    const response = await fetch(`${PYTHON_API_URL}${endpoint}`, options);
    const data = await response.json();
    return { status: response.status, data };
}

app.get('/api/py/health', async (req, res) => {
    try {
        const { status, data } = await forwardToPython('/api/py/health');
        return res.status(status).json(data);
    } catch (err) {
        return res.status(502).json({ success: false, error: 'Python-сервис недоступен' });
    }
});

app.get('/api/py/sources', async (req, res) => {
    try {
        const { status, data } = await forwardToPython('/api/py/sources');
        return res.status(status).json(data);
    } catch (err) {
        return res.status(502).json({ success: false, error: 'Python-сервис недоступен' });
    }
});

app.post('/api/py/law-ask', async (req, res) => {
    try {
        const { status, data } = await forwardToPython('/api/py/law-ask', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body || {})
        });
        return res.status(status).json(data);
    } catch (err) {
        return res.status(502).json({
            success: false,
            error: 'ИИ-модуль временно недоступен. Обратитесь к официальным источникам (mehnat.tj / ncz.tj).'
        });
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});