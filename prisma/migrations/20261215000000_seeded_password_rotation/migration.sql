ALTER TABLE "User"
ADD COLUMN "mustChangePassword" BOOLEAN NOT NULL DEFAULT false;

UPDATE "User"
SET
  "mustChangePassword" = true,
  "securityVersion" = "securityVersion" + 1
WHERE lower("email") IN (
  'gading@gmail.com',
  'dery@gmail.com',
  'rafli@gmail.com',
  'gading-client@gmail.com',
  'dery-client@gmail.com',
  'rafli-client@gmail.com'
);

UPDATE "User"
SET
  "isActive" = false,
  "securityVersion" = "securityVersion" + 1
WHERE lower("email") IN (
    'admin@aldera.tech',
    'dev@aldera.tech',
    'client@aldera.tech',
    'budi@example.com',
    'admin@solvo.tech',
    'dev@solvo.tech',
    'siti@example.com'
  )
  OR (
    "name" = 'Aldera Admin'
    AND "roles" @> ARRAY['ADMIN']::"Role"[]
    AND lower("email") NOT IN (
      'gading@gmail.com',
      'dery@gmail.com',
      'rafli@gmail.com',
      'gading-client@gmail.com',
      'dery-client@gmail.com',
      'rafli-client@gmail.com'
    )
  );
