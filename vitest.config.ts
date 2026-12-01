/**
 * Copyright (C) 2025 Unstable Studios, LLC
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { defineConfig } from 'vitest/config';

// Separate from vite.config.ts so tests don't load the Cloudflare plugin,
// which would start workerd.
export default defineConfig({
	test: {
		environment: 'node',
		include: ['worker/**/*.test.ts', 'src/**/*.test.{ts,tsx}'],
	},
});
