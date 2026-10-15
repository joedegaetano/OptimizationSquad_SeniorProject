BEGIN;

CREATE TABLE "USER" (
                        "UUID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),

                        "userName" VARCHAR(50) NOT NULL
                            CHECK (length(trim("userName")) > 0),

                        "firstName" VARCHAR(100) NOT NULL
                            CHECK (length(trim("firstName")) > 0),

                        "lastName" VARCHAR(100) NOT NULL
                            CHECK (length(trim("lastName")) > 0),

                        "emailAddress" VARCHAR(254) NOT NULL
                            CHECK (length(trim("emailAddress")) > 0)
);

CREATE UNIQUE INDEX user_username_unique
    ON "USER" (lower(trim("userName")));

CREATE UNIQUE INDEX user_email_unique
    ON "USER" (lower(trim("emailAddress")));

CREATE TABLE "USER_PROFILE" (
                                "UUID" UUID PRIMARY KEY
                                    REFERENCES "USER" ("UUID") ON DELETE CASCADE,

                                points INTEGER NOT NULL DEFAULT 0
                                    CHECK (points >= 0),

                                "avatarId" SMALLINT NOT NULL DEFAULT 1
                                    CHECK ("avatarId" BETWEEN 1 AND 5)
);

COMMIT;