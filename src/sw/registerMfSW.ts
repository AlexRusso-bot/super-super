// src/sw/registerMfSW.ts
export async function registerMfSW() {
	if (!('serviceWorker' in navigator)) return;
	// В dev-режиме SW может мешать HMR — включаем только в проде
	if (import.meta.env.DEV) return;

	// try {
	// 	await navigator.serviceWorker.register('/sw.mf.js', { scope: '/' })
	// 		.then(reg => console.log('[PAGE] SW registered with scope:', reg.scope))
	// 		.catch(error => console.error('[PAGE] SW register failed:', error));
	// 	await navigator.serviceWorker.ready;
	// 	await navigator.serviceWorker.getRegistrations().then(reg => console.log('[PAGE] SW registations:', reg))
	// } catch (error) {
	// 	// eslint-disable-next-line no-console -- SW
	// 	console.error('SW register error', error);
	// }
}
