ALTER TABLE "SiteSetting"
ADD COLUMN "threadsUrl" TEXT;

UPDATE "SiteSetting"
SET
  "githubUrl" = 'https://github.com/AlderaTech',
  "linkedinUrl" = NULL,
  "instagramUrl" = CASE
    WHEN "instagramUrl" IN (
      'https://instagram.com/aldera.tech',
      'https://instagram.com/aldera.tech/'
    ) THEN 'https://www.instagram.com/aldera.tech/'
    ELSE "instagramUrl"
  END,
  "threadsUrl" = 'https://www.threads.com/@aldera.tech',
  "twitterUrl" = NULL,
  "youtubeUrl" = NULL,
  "tiktokUrl" = CASE
    WHEN "tiktokUrl" IN (
      'https://tiktok.com/@alderatech',
      'https://tiktok.com/@alderatech/'
    ) THEN 'https://www.tiktok.com/@aldera.tech'
    ELSE "tiktokUrl"
  END,
  "facebookUrl" = NULL,
  "discordUrl" = NULL
WHERE "id" = 'site';
