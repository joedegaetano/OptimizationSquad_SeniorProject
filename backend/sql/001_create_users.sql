BEGIN;

-- CREATE TABLE "USER" (
--                         "UUID" UUID PRIMARY KEY DEFAULT gen_random_uuid(),

--                         "userName" VARCHAR(50) NOT NULL
--                             CHECK (length(trim("userName")) > 0),

--                         "firstName" VARCHAR(100) NOT NULL
--                             CHECK (length(trim("firstName")) > 0),

--                         "lastName" VARCHAR(100) NOT NULL
--                             CHECK (length(trim("lastName")) > 0),

--                         "emailAddress" VARCHAR(254) NOT NULL
--                             CHECK (length(trim("emailAddress")) > 0)
-- );

-- CREATE UNIQUE INDEX user_username_unique
--     ON "USER" (lower(trim("userName")));

-- CREATE UNIQUE INDEX user_email_unique
--     ON "USER" (lower(trim("emailAddress")));

-- CREATE TABLE "USER_PROFILE" (
--                                 "UUID" UUID PRIMARY KEY
--                                     REFERENCES "USER" ("UUID") ON DELETE CASCADE,

--                                 points INTEGER NOT NULL DEFAULT 0
--                                     CHECK (points >= 0),

--                                 "avatarId" SMALLINT NOT NULL DEFAULT 1
--                                     CHECK ("avatarId" BETWEEN 1 AND 5)
-- );

-- CLEAN UP
DROP TABLE IF EXISTS "USER_PROFILE" CASCADE;
DROP TABLE IF EXISTS "USER" CASCADE;
DROP TABLE IF EXISTS "USER_TASK_PROGRESS" CASCADE;
DROP TABLE IF EXISTS "USER_PROGRESS" CASCADE;

-- PLAYER PROFILE
CREATE TABLE "USER_PROFILE" (

                        "uName" VARCHAR(50) PRIMARY KEY, -- Username

                        "avSelected" SMALLINT NOT NULL DEFAULT 1
                            CHECK ("avSelected BETWEEN 1 AND 5"), -- Avatar selected

                        points INTGER NOT NULL DEFAULT 0
                            CHECK (points >= 0) -- Total points

);

-- OVERALL GAME PROGRESS
CREATE TABLE "USER_PROGRESS" (
                        "uName" VARCHAR(50) PRIMARY KEY,

                        currentTask SMALLINT NOT NULL DEFAULT 1
                            CHECK (currentTask BETWEEN 1 AND 8), -- Current unlocked task
                        
                        tasksCompleted SMALLINT NOT NULL DEFAULT 0
                            CHECK (tasksCompleted BETWEEN 0 AND 8), -- Number of tasks completed

                        tutorialComplete BOOLEAN NOT NULL DEFAULT FALSE, -- Completion status per tutorial

                        totalPlayTimeSeconds INTEGER NOT NULL DEFAULT 0
                            CHECK (totalPlayTimeSeconds >= 0), -- Total playtime

                        lastLogin TIMESTAMP, -- Last login

                        FOREIGN KEY ("uName")
                            REFERENCES "USER_PROFILE"("uName")
                            ON DELETE CASCADE
);

-- INDIVIDUAL TASKS STATS
CREATE TABLE "USER_TASK_PROGRESS" (
                        "uName" VARCHAR(50) NOT NULL,

                        taskNumber SMALLINT NOT NULL
                            CHECK (taskNumber BETWEEN 1 AND 8),

                        completed BOOLEAN NOT NULL DEFAULT FALSE, -- Completion status per task

                        timeSpentSeconds INTEGER NOT NULL DEFAULT 0
                            CHECK (timeSpentSeconds >= 0), -- time spent per task

                        PRIMARY KEY ("uName", taskNumber),

                        FOREIGN KEY ("uName")
                            REFERENCES "USER_PROFILE"("uName")
                            ON DELETE CASCADE
)

COMMIT;
