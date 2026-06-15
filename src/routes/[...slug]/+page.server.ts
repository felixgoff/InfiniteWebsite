import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';
import { createChat } from '$lib/server/api';
export const prerender = false;

export const load: PageServerLoad = async ({ params, cookies }) => {
	let id = cookies.get('sessionid');
	if (!id) {
		id = crypto.randomUUID();
	}
	void createChat(params.slug,id);

	return {
		id:id
	}
};