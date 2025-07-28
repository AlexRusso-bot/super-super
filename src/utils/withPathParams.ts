/**
 * Функция, упрощающая подстановку строчных параметров в строку запроса
 *
 * @example
 *
 * ```typescript
 * const path = '/api/:caseId/path/:id/next-path/:someId'
 * const pathWithParams = withParams(path, { caseId: '123', id: 'id-12', someId: 'someId-42' })
 *
 *	// log -> /api/123/path/id-12/next-path/someId-42
 * ```
 *
 * @returns
 *
 * Возвращает строку с подставленными параметрами
 */
export const withPathParams = <Path extends string>(path: Path, params: ParamsFromPath<Path>) => {
	let resultPath = ''

	for (const [key, value] of Object.entries(params)) {
		const param = `:${key}`

		if (!path.includes(param)) {
			throw new TypeError(`Given path "${path}" is not containing "${param}"`)
		}

		resultPath = (resultPath || path).replace(param, String(value))
	}

	return resultPath
}

type JoinedParams<T extends string, P> = Record<T | keyof P, string | number>
type ParamsFromPath<
	Path,
	ParamsObject = object,
> = Path extends `${string}/:${infer Param}/${infer Rest}`
	? ParamsFromPath<Rest, JoinedParams<Param, ParamsObject>>
	: Path extends `${string}/:${infer Param}`
		? JoinedParams<Param, ParamsObject>
		: Path extends `:${infer Param}`
			? JoinedParams<Param, ParamsObject>
			: never
