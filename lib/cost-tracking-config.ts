/**
 * Cost tracking configuration for Access4All.
 *
 * Enables optional LLM cost tracking when those environment variables are set.
 */

export const costTrackingConfig = {
  enabled: process.env.COST_TRACKING_ENABLED !== 'false',
  storagePath: process.env.COST_TRACKING_PATH || './logs/llm-costs',
  autoPersistIntervalMs: parseInt(process.env.COST_TRACKING_AUTO_PERSIST_MS || '60000', 10),
  slackNotifications: process.env.SLACK_WEBHOOK_URL !== undefined,
  emailNotifications: process.env.COST_TRACKING_EMAIL_FROM !== undefined,
  productionOnly: process.env.COST_TRACKING_PRODUCTION_ONLY === 'true',
};

export default costTrackingConfig;
