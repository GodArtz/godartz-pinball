CREATE TABLE pilots(id TEXT PRIMARY KEY, name TEXT NOT NULL, icon INTEGER DEFAULT 0, secret TEXT UNIQUE, prefs TEXT, seen INTEGER DEFAULT 0, playing INTEGER DEFAULT 0);
--> statement-breakpoint
CREATE TABLE tickets(key TEXT PRIMARY KEY,uid TEXT,expires INTEGER);
--> statement-breakpoint
CREATE TABLE matches(id TEXT PRIMARY KEY,uid TEXT,mode TEXT,score INTEGER,ts INTEGER);
--> statement-breakpoint
CREATE INDEX results ON matches(uid,mode,score);
--> statement-breakpoint
CREATE TABLE links(owner TEXT,target TEXT,status TEXT,PRIMARY KEY(owner,target));
--> statement-breakpoint
CREATE TABLE messages(id INTEGER PRIMARY KEY AUTOINCREMENT,uid TEXT,ch TEXT,body TEXT,ts INTEGER);
--> statement-breakpoint
CREATE INDEX channel ON messages(ch,id);
--> statement-breakpoint
CREATE TABLE rooms(id TEXT PRIMARY KEY,rev INTEGER,ts INTEGER,summary TEXT,body TEXT);
--> statement-breakpoint
CREATE INDEX recent ON pilots(seen);
