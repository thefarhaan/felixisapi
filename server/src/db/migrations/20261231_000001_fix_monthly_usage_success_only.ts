import type { Db } from '../types.js';

/** Only count successful requests in model_monthly_usage and recompute inflated error totals. */
export function up(db: Db): void {
  db.exec(`
    DROP TRIGGER IF EXISTS requests_model_monthly_usage;

    CREATE TRIGGER requests_model_monthly_usage
    AFTER INSERT ON requests
    WHEN NEW.request_type = 'chat'
      AND NEW.status = 'success'
      AND strftime('%Y-%m', NEW.created_at) IS NOT NULL
    BEGIN
      INSERT INTO model_monthly_usage (platform, model_id, month, tokens)
      VALUES (NEW.platform, NEW.model_id, strftime('%Y-%m', NEW.created_at),
              NEW.input_tokens + NEW.output_tokens)
      ON CONFLICT(platform, model_id, month) DO UPDATE SET
        tokens = tokens + excluded.tokens;
    END;

    DELETE FROM model_monthly_usage;

    INSERT INTO model_monthly_usage (platform, model_id, month, tokens)
    SELECT platform, model_id, strftime('%Y-%m', created_at),
           SUM(input_tokens + output_tokens)
      FROM requests
     WHERE request_type = 'chat'
       AND status = 'success'
       AND strftime('%Y-%m', created_at) IS NOT NULL
     GROUP BY platform, model_id, strftime('%Y-%m', created_at);
  `);
}

export function down(db: Db): void {
  db.exec(`
    DROP TRIGGER IF EXISTS requests_model_monthly_usage;
    CREATE TRIGGER requests_model_monthly_usage
    AFTER INSERT ON requests
    WHEN NEW.request_type = 'chat'
      AND strftime('%Y-%m', NEW.created_at) IS NOT NULL
    BEGIN
      INSERT INTO model_monthly_usage (platform, model_id, month, tokens)
      VALUES (NEW.platform, NEW.model_id, strftime('%Y-%m', NEW.created_at),
              NEW.input_tokens + NEW.output_tokens)
      ON CONFLICT(platform, model_id, month) DO UPDATE SET
        tokens = tokens + excluded.tokens;
    END;
  `);
}
