CREATE TABLE "factories" (
	"id" serial PRIMARY KEY NOT NULL,
	"holder" varchar NOT NULL,
	"name" varchar NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "guidlines" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar NOT NULL,
	"file_url" varchar NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
