ALTER TABLE pilots ADD COLUMN founder INTEGER DEFAULT 0;
--> statement-breakpoint
CREATE UNIQUE INDEX one_founder ON pilots(founder) WHERE founder=1;
--> statement-breakpoint
ALTER TABLE pilots ADD COLUMN gifts INTEGER DEFAULT 0;
--> statement-breakpoint
ALTER TABLE pilots ADD COLUMN unlocked INTEGER DEFAULT 0;
--> statement-breakpoint
ALTER TABLE pilots ADD COLUMN portrait TEXT DEFAULT '';
--> statement-breakpoint
ALTER TABLE pilots ADD COLUMN tag INTEGER DEFAULT 0;
--> statement-breakpoint
ALTER TABLE pilots ADD COLUMN banner INTEGER DEFAULT 0;
--> statement-breakpoint
ALTER TABLE matches ADD COLUMN detail TEXT DEFAULT '';
--> statement-breakpoint
ALTER TABLE matches ADD COLUMN quit INTEGER DEFAULT 0;
--> statement-breakpoint
ALTER TABLE matches ADD COLUMN missions INTEGER DEFAULT 0;
--> statement-breakpoint
ALTER TABLE matches ADD COLUMN hits INTEGER DEFAULT 0;
--> statement-breakpoint
CREATE INDEX career25 ON matches(uid,mode,score);
--> statement-breakpoint
CREATE TABLE identities(provider TEXT, subject TEXT, uid TEXT, PRIMARY KEY(provider,subject));
