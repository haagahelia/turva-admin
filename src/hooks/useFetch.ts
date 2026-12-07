import { useEffect, useState } from 'react';
import { apiFetch } from '../api/apiFetch';

interface FetchState<T> {
	data: T[];
	error: string | null;
}

/**
 * Fetches a JSON array from the given URL once on mount, with the admin token.
 * Returns the received data and an error message if the request failed.
 */
export const useFetch = <T>(url: string): FetchState<T> => {
	const [data, setData] = useState<T[]>([]);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		apiFetch<T[]>(url)
			.then((json) => setData(json))
			.catch((fetchError: Error) => setError(fetchError.message));
	}, [url]);

	return { data, error };
};
