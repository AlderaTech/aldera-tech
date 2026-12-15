UPDATE "SiteSetting"
SET "phone" = '08132745175'
WHERE "id" = 'site';

ALTER TABLE "SiteSetting"
DROP COLUMN "whatsapp";
