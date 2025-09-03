// src/sw/registerMfSW.ts
export async function registerMfSW() {
	if (!('serviceWorker' in navigator)) return;
	// В dev-режиме SW может мешать HMR — включаем только в проде
	if (import.meta.env.DEV) return;

	try {
		await navigator.serviceWorker.register('/sw.mf.js', { scope: '/' });
		await navigator.serviceWorker.ready;
	} catch (error) {
		// eslint-disable-next-line no-console -- SW
		console.error('SW register error', error);
	}
}
