const LOCALE =
	typeof navigator !== "undefined" && navigator.language ? navigator.language : "ru-RU";

const MS_DAY = 24 * 60 * 60 * 1000;
const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/**
 * Format date with relative Russian labels when appropriate.
 *
 * Defaults:
 *  - Today: "Сегодня"
 *  - Yesterday: "Вчера"
 *  - Past ≤ relativePastDays (default 7): "N дней назад"
 *  - Future: absolute date "D месяц" (no "Завтра"/"Послезавтра")
 *
 * You can allow future-relative labels by passing { showFutureRelative: true }.
 */
export const formatDate = (
	date: Date,
	opts: { showFutureRelative?: boolean; relativePastDays?: number } = {}
): string => {
	try {
		if (Number.isNaN(date.getTime())) return "";

		const { showFutureRelative = false, relativePastDays = 7 } = opts;

		const diffDays = isSameDay(date)

		const rtf = new Intl.RelativeTimeFormat(LOCALE, { numeric: "auto" });

		// Direct labels
		if (diffDays === 0) return "Сегодня";
		if (diffDays === -1) return "Вчера";

		// Past (relative within window)
		if (diffDays < 0 && Math.abs(diffDays) <= relativePastDays) {
			return rtf.format(diffDays, "day"); // e.g., "2 дня назад"
		}

		// Future (optional relative)
		if (showFutureRelative) {
			if (diffDays === 1) return "Завтра";
			if (diffDays === 2) return "Послезавтра";
			if (diffDays > 0 && diffDays <= 7) return rtf.format(diffDays, "day"); // "через N дней"
		}

		return "";
	} catch {
		return "";
	}
};

export const isSameDay = (date: Date)=> {
	const today = startOfDay(new Date())
	const target = startOfDay(date);
	return Math.round((target.getTime() - today.getTime()) / MS_DAY);
}
