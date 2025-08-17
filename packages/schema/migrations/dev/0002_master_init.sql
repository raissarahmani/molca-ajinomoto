CREATE TYPE "public"."downtime_category" AS ENUM('PLANNED', 'UNPLANNED', 'SMALL_STOP');--> statement-breakpoint
CREATE TABLE "downtimes" (
	"id" serial PRIMARY KEY NOT NULL,
	"area_id" integer,
	"line_id" integer,
	"machine_id" integer,
	"start" timestamp with time zone NOT NULL,
	"end" timestamp with time zone DEFAULT NULL,
	"category" "downtime_category" NOT NULL,
	"reason_id" integer,
	"reason_text" text DEFAULT '',
	"detail_reason" text DEFAULT '',
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "downtime_reasons" (
	"id" serial PRIMARY KEY NOT NULL,
	"area_id" integer,
	"line _id" integer,
	"category" "downtime_category" NOT NULL,
	"code" varchar NOT NULL,
	"description" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "downtimes" ADD CONSTRAINT "downtimes_area_id_areas_id_fk" FOREIGN KEY ("area_id") REFERENCES "public"."areas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "downtimes" ADD CONSTRAINT "downtimes_line_id_lines_id_fk" FOREIGN KEY ("line_id") REFERENCES "public"."lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "downtimes" ADD CONSTRAINT "downtimes_machine_id_machines_id_fk" FOREIGN KEY ("machine_id") REFERENCES "public"."machines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "downtimes" ADD CONSTRAINT "downtimes_reason_id_downtime_reasons_id_fk" FOREIGN KEY ("reason_id") REFERENCES "public"."downtime_reasons"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "downtime_reasons" ADD CONSTRAINT "downtime_reasons_area_id_areas_id_fk" FOREIGN KEY ("area_id") REFERENCES "public"."areas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "downtime_reasons" ADD CONSTRAINT "downtime_reasons_line _id_lines_id_fk" FOREIGN KEY ("line _id") REFERENCES "public"."lines"("id") ON DELETE no action ON UPDATE no action;