// src/sw/handshake.ts
export function swHandshake() {
	if (!('serviceWorker' in navigator)) return;
	if (import.meta.env.DEV) return;

	// Слушаем ответ от SW
	navigator.serviceWorker.addEventListener('message', (event) => {
		if (event.data?.type === 'PONG') {
			// eslint-disable-next-line no-console -- SW
			console.info('[SW]', 'Handshake OK:', event.data);
		}
		if (event.data?.type === 'MF_ACTIVE_MODULE') {
			// eslint-disable-next-line no-console -- SW
			console.info('[SW]', 'Module Id:', event.data);
		}
	});

	// Если контроллер уже есть — шлём PING.
	// Если нет — дождёмся смены контроллера.
	const sendPing = () => navigator.serviceWorker.controller?.postMessage({ type: 'PING' });

	if (navigator.serviceWorker.controller) {
		sendPing();
	} else {
		navigator.serviceWorker.addEventListener('controllerchange', () => {
			sendPing();
		}, { once: true });
	}
}
