import { withSentryConfig } from '@sentry/nextjs';
const nextConfig = {};
// console.log('Loaded env:', process.env);
export const {
				NEXT_PUBLIC_PROJECT_ID: PROJECT_ID,
				NEXT_PUBLIC_API_KEY: API_KEY,
				NEXT_PUBLIC_DATABASE_ID: DATABASE_ID,
				NEXT_PUBLIC_PATIENT_COLLECTION_ID: PATIENT_COLLECTION_ID,
				NEXT_PUBLIC_DOCTOR_COLLECTION_ID: DOCTOR_COLLECTION_ID,
				NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID: APPOINTMENT_COLLECTION_ID,
				NEXT_PUBLIC_ENDPOINT: ENDPOINT,
				NEXT_PUBLIC_BUCKET_ID: BUCKET_ID
} = process.env;

export default withSentryConfig(nextConfig, {
 // For all available options, see:
	// https://www.npmjs.com/package/@sentry/webpack-plugin#options

	org: "danil-ry",

 project: "javascript-nextjs",

 // Only print logs for uploading source maps in CI
	silent: !process.env.CI,

 // For all available options, see:
	// https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

	// Upload a larger set of source maps for prettier stack traces (increases build time)
	widenClientFileUpload: true,

 // Uncomment to route browser requests to Sentry through a Next.js rewrite to circumvent ad-blockers.
	// This can increase your server load as well as your hosting bill.
	// Note: Check that the configured route will not match with your Next.js middleware, otherwise reporting of client-
	// side errors will fail.
	// tunnelRoute: "/monitoring",

	// Automatically tree-shake Sentry logger statements to reduce bundle size
	disableLogger: true,

 // Enables automatic instrumentation of Vercel Cron Monitors. (Does not yet work with App Router route handlers.)
	// See the following for more information:
	// https://docs.sentry.io/product/crons/
	// https://vercel.com/docs/cron-jobs
	automaticVercelMonitors: true
});