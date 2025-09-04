// public/sw.mf.js
/* eslint-disable no-undef */

// clientId -> moduleId

const clientToModule = new Map();

/** Активируемся без ожидания закрытия старой версии */
self.addEventListener('install', (event) => {
	console.log('[SW] install');
	event.waitUntil(self.skipWaiting());
});

self.addEventListener('activate', (event) => {
	console.log('[SW] activate');
	event.waitUntil(self.clients.claim());
});

self.addEventListener('error', e => {
	console.error('[SW] error:', e.message, e.filename, e.lineno, e.colno);
});

self.addEventListener('unhandledrejection', e => {
	console.error('[SW] unhandledrejection:', e.reason);
});

/** Получаем активный moduleId от страницы */
self.addEventListener('message', (event) => {
	try {
		const clientId = event?.source?.id;
		if (!clientId) return;

		const data = event.data || {};
		console.group('addEventListener(message)');
		console.log('data:', data);
		console.groupEnd();

		if (data.type === 'MF_ACTIVE_MODULE') {
			clientToModule.set(clientId, data.moduleId || null);
		}

		if (data.type === 'PING') {
			event.waitUntil((async () => {
				const client = clientId ? await self.clients.get(clientId) : null;
				client?.postMessage({ type: 'PONG', from: 'sw.mf' });
			})());
		}
	} catch (_) { /* no-op */ }
});

/** Список путей, которые не трогаем вовсе */
function shouldBypass(url) {
	const p = url.pathname;

	// Статика/служебные
	const bypassPrefixes = [
		'/assets',
		'/auth',
		'/environment',
		'/index',
		'/logo',
		'/manifest',
		'/mockServiceWorker',
		'/sw',
		'/workbox',
	];

	if (bypassPrefixes.some((prefix) => p.startsWith(prefix))) return true;

	return false;
}

/** Перехват и переписывание API-запросов */
self.addEventListener('fetch', (event) => {
	const req = event.request;
	const method = req.method.toUpperCase();

	console.group('Fetching ' + new URL(req.url).pathname);
	console.log('[SW] fetch:', event.request.method, event.request.url, 'clientId=', event.clientId);
	console.log('request: ', req);
	console.log('method: ', method);
	console.log('self.location.origin: ', self.location.origin);
	console.log('clientToModule: ', clientToModule);
	console.log('event.clientId: ', event.clientId);
	console.log('moduleId: ', clientToModule.get(event.clientId) || null);
	console.groupEnd()

	// Обрабатываем только обычные HTTP-методы
	if (!['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'].includes(method)) return;

	const url = new URL(req.url);

	// Только same-origin
	if (url.origin !== self.location.origin) return;

	// Пропускаем статику/служебные
	if (shouldBypass(url)) return;

	// Работает только для /api/**
	// if (!url.pathname.startsWith('/api/')) return;

	// moduleId для этой вкладки
	const moduleId = clientToModule.get(event.clientId) || null;
	if (!moduleId) return; // нет активной модалки — не переписываем

	// Новый путь: /mf/<moduleId>/api/...
	const rewritten = new URL(url.href);
	rewritten.pathname = `/mf/${encodeURIComponent(moduleId)}${url.pathname}`;

	console.log('rewritten: ', rewritten)
	console.log('pathname: ', rewritten.pathname)

	// ВОЖНО: создаём новый Request с новым URL, сохраняя остальное поведение
	// В body нужно передавать поток. Для GET/HEAD тела нет.
	const init = {
		method: req.method,
		headers: req.headers,                   // Headers можно переиспользовать
		body: ['GET', 'HEAD'].includes(method) ? undefined : req.clone().body,
		mode: req.mode,
		credentials: req.credentials,
		cache: req.cache,
		redirect: req.redirect,
		referrer: req.referrer,
		referrerPolicy: req.referrerPolicy,
		integrity: req.integrity,
		keepalive: req.keepalive,
		// duplex может быть нужен в новых браузерах для потоковых POST
		duplex: req.duplex
	};

	event.respondWith(fetch(new Request(rewritten.href, init)));
});
