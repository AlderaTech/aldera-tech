DO $$
DECLARE
  has_whatsapp BOOLEAN;
  has_phone BOOLEAN;
BEGIN
  SELECT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = current_schema()
      AND table_name = 'SiteSetting'
      AND column_name = 'whatsapp'
  ) INTO has_whatsapp;

  SELECT EXISTS (
    SELECT 1
    FROM information_schema.columns
    WHERE table_schema = current_schema()
      AND table_name = 'SiteSetting'
      AND column_name = 'phone'
  ) INTO has_phone;

  IF has_whatsapp AND has_phone THEN
    EXECUTE 'UPDATE "SiteSetting"
      SET "phone" = COALESCE(NULLIF("phone", ''''), NULLIF("whatsapp", ''''))
      WHERE NULLIF("whatsapp", '''') IS NOT NULL';
    EXECUTE 'ALTER TABLE "SiteSetting" DROP COLUMN "whatsapp"';
  ELSIF has_whatsapp THEN
    EXECUTE 'ALTER TABLE "SiteSetting" RENAME COLUMN "whatsapp" TO "phone"';
  END IF;
END $$;
