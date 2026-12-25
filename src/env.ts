import { defineEnvVars } from '@sveltejs/kit/env';

// Optional, so the site still builds and runs without them. The contact form then says email isn't set up.
const optional = (value: string | undefined) => value;

export const variables = defineEnvVars({
	RESEND_API_KEY: { schema: optional, description: 'Sends the contact form on /build' },
	CONTACT_TO_EMAIL: { schema: optional, description: 'Inbox that receives contact form messages' },
	CONTACT_FROM_EMAIL: {
		schema: optional,
		description: 'Sender address, on a domain verified in Resend'
	}
});
