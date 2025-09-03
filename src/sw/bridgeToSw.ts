// src/sw/bridgeToSw.ts
import { store, selectActiveModuleId } from '@store';

function postActiveModuleId(moduleId: string | null) {
	const ctrl = navigator.serviceWorker.controller;
	if (!ctrl) return;
	console.log("[SW] postActiveModuleId moduleId: ", moduleId)
	ctrl.postMessage({ type: 'MF_ACTIVE_MODULE', moduleId });
}

function ensureInitialPost(currentId: string | null) {
	// Если контроллер уже есть — отправим сразу
	if (navigator.serviceWorker.controller) {
		postActiveModuleId(currentId);
		return;
	}
	// Иначе дождёмся, когда SW возьмёт вкладку под контроль
	navigator.serviceWorker.addEventListener('controllerchange', () => {
		postActiveModuleId(currentId);
	}, { once: true });
}

export function bridgeActiveModuleToSW() {
	if (!('serviceWorker' in navigator)) return;
	if (import.meta.env.DEV) return; // в деве отключено, чтобы не мешать HMR

	let lastId: string | null = null;

	const getId = () => selectActiveModuleId(store.getState());

	console.group("bridgeActiveModuleToSW")
	console.log('[SW] store: ', store.getState())
	console.log('[SW] selectActiveModuleId(store.getState()): ', selectActiveModuleId(store.getState()))
	console.groupEnd()

	// Отправим текущее значение один раз, как только контроллер будет готов
	ensureInitialPost(getId());

	// Реагируем на дальнейшие изменения
	store.subscribe(() => {
		const id = getId();
		if (id !== lastId) {
			lastId = id;
			postActiveModuleId(id);
		}
	});
}
