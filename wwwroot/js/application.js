// Функция для подстановки цветных статусов
function getStatusBadge(status) {
    const s = String(status || '').trim().toLowerCase();

    if (['одобрено', 'одобрена', 'одобрен', 'approved', 'принята', 'принято'].includes(s) || s.includes('одобр')) {
        return `<span class="badge badge-approved">Одобрено</span>`;
    }
    if (['отклонено', 'отклонена', 'отклонен', 'rejected', 'отказ'].includes(s) || s.includes('отклон')) {
        return `<span class="badge badge-rejected">Отклонено</span>`;
    }
    return `<span class="badge badge-pending">На проверке</span>`;
}

// Загрузка данных при старте
window.onload = async function() {
    const userEmail =
        localStorage.getItem('currentUserEmail') ||
        localStorage.getItem('migration_user_email');

    if (!userEmail) {
        document.getElementById('profileCard').innerHTML = `
            <h2>Вы еще не авторизованы</h2>
            <p style="margin-top: 8px; color: var(--text-muted);">Зарегистрируйтесь или войдите в систему для работы с базой данных.</p>
            <a href="registration.html" style="display:inline-block; margin-top:12px; color: var(--accent-red); font-weight:bold;">Перейти к регистрации ➔</a>
        `;
        document.getElementById('appList').innerHTML = '<p style="color:var(--text-muted);">Заявки отсутствуют.</p>';
        return;
    }

    try {
        const res = await fetch(`/api/user-data?email=${encodeURIComponent(userEmail)}`);
        const data = await res.json();

        if (!res.ok || !data.success) {
            document.getElementById('userName').innerText = data.message || data.error || 'Не удалось загрузить профиль';
            document.getElementById('appList').innerHTML = '<p style="color:var(--text-muted);">Заявки не найдены.</p>';
            return;
        }

        document.getElementById('userName').innerText = `${data.user.full_name} | ${data.user.email} | ${data.user.phone || 'Телефон не указан'}`;

        const appContainer = document.getElementById('appList');
        if (data.applications.length === 0) {
            appContainer.innerHTML = '<p style="color:var(--text-muted);">У вас пока нет активных заявок в базе данных.</p>';
        } else {
            appContainer.innerHTML = data.applications.map(app => `
                <div class="app-item">
                    <div class="app-header">
                        <strong>№ ${app.app_number}</strong>
                        ${getStatusBadge(app.status)}
                    </div>
                    <p style="font-size: 13px;"><strong>Услуга:</strong> ${app.service_type}</p>
                    <p style="font-size: 13px;"><strong>Регион:</strong> ${app.region}</p>
                    <p style="font-size: 12px; color: var(--text-muted); margin-top:4px;">Дата записи в БД: ${new Date(app.created_at).toLocaleString()}</p>

                    <div class="notification-box">
                        🔔 <strong>Уведомление:</strong> ${app.notification}
                    </div>
                </div>
            `).join('');
        }
    } catch (err) {
        console.error('Ошибка загрузки данных из БД:', err);
        const userNameEl = document.getElementById('userName');
        if (userNameEl) userNameEl.innerText = 'Ошибка соединения с сервером';
        document.getElementById('appList').innerHTML = '<p style="color:var(--text-muted);">Не удалось загрузить заявки. Проверьте подключение к серверу.</p>';
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            localStorage.removeItem('currentUserEmail');
            localStorage.removeItem('migration_user_email');
            localStorage.removeItem('user');
            sessionStorage.clear();
            window.location.href = 'index.html';
        });
    }
});

function formatBotMessage(text) {
    const escaped = String(text || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    return escaped
        .replace(
            /(https?:\/\/[^\s<]+)/g,
            '<a href="$1" target="_blank" rel="noopener noreferrer" style="color:#0b57d0;text-decoration:underline;">$1</a>'
        )
        .replace(/\n/g, "<br>");
}