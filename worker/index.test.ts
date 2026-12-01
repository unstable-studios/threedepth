/**
 * Copyright (C) 2025 Unstable Studios, LLC
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { describe, expect, it } from 'vitest';
import worker from './index';

type WorkerRequest = Parameters<typeof worker.fetch>[0];

function request(path: string): WorkerRequest {
	return new Request(`https://threedepth.com${path}`) as WorkerRequest;
}

describe('worker', () => {
	it('answers /api/ with JSON', async () => {
		const res = await worker.fetch(request('/api/'));
		expect(res.status).toBe(200);
		expect(res.headers.get('content-type')).toContain('application/json');
		expect(await res.json()).toEqual({ name: 'Cloudflare' });
	});

	it('returns 404 outside /api/', async () => {
		const res = await worker.fetch(request('/not-an-api-route'));
		expect(res.status).toBe(404);
	});
});
