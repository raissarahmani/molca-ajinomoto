CREATE TYPE "public"."category_line" AS ENUM('PACKAGE', 'BULK');--> statement-breakpoint
CREATE TYPE "public"."sku_package" AS ENUM('BAG', 'CALENDER', 'INNER', 'CARTON', 'SAK');--> statement-breakpoint
CREATE TYPE "public"."unit_cycle_time_enum" AS ENUM('BAG_PER_MINUTE', 'SAK_PER_MINUTE', 'PCS_PER_MINUTE');--> statement-breakpoint
CREATE TABLE "areas" (
	"id" serial PRIMARY KEY NOT NULL,
	"factory_id" integer NOT NULL,
	"name" varchar NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "lines" (
	"id" serial PRIMARY KEY NOT NULL,
	"area_id" integer NOT NULL,
	"code" varchar NOT NULL,
	"name" varchar NOT NULL,
	"category" "category_line" DEFAULT 'PACKAGE' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "lines_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "lines_to_skus" (
	"line_id" integer,
	"sku_id" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "lines_to_skus_line_id_sku_id_pk" PRIMARY KEY("line_id","sku_id")
);
--> statement-breakpoint
CREATE TABLE "machines" (
	"id" serial PRIMARY KEY NOT NULL,
	"line_id" integer NOT NULL,
	"code" varchar NOT NULL,
	"name" varchar NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "reject_reasons" (
	"id" serial PRIMARY KEY NOT NULL,
	"reason" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "reject_reason_to_area" (
	"reject_reason_id" integer,
	"area_id" integer,
	CONSTRAINT "reject_reason_to_area_reject_reason_id_area_id_pk" PRIMARY KEY("reject_reason_id","area_id")
);
--> statement-breakpoint
CREATE TABLE "reject_reason_to_sku" (
	"reject_reason_id" integer,
	"sku_id" integer,
	CONSTRAINT "reject_reason_to_sku_reject_reason_id_sku_id_pk" PRIMARY KEY("reject_reason_id","sku_id")
);
--> statement-breakpoint
CREATE TABLE "skus" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" varchar NOT NULL,
	"code" varchar NOT NULL,
	"cycle_time" numeric(15, 3) NOT NULL,
	"unit_cycle_time" "unit_cycle_time_enum" NOT NULL,
	"price" numeric(15, 3) NOT NULL,
	"cost" numeric(15, 3) NOT NULL,
	"area_id" integer,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "skus_code_unique" UNIQUE("code")
);
--> statement-breakpoint
CREATE TABLE "sku_conversions" (
	"id" serial PRIMARY KEY NOT NULL,
	"sort_order" integer NOT NULL,
	"sku_id" integer NOT NULL,
	"value" numeric(1000, 2) NOT NULL,
	"unit" varchar NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sku_packagings" (
	"id" serial PRIMARY KEY NOT NULL,
	"sort_order" integer NOT NULL,
	"sku_id" integer NOT NULL,
	"package" "sku_package" NOT NULL,
	"is_default" boolean NOT NULL,
	"weight" numeric(10, 2) NOT NULL,
	"min_weight" numeric(10, 2) NOT NULL,
	"max_weight" numeric(10, 2) NOT NULL,
	"length" integer NOT NULL,
	"width" integer NOT NULL,
	"height" integer NOT NULL,
	"volume" integer NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sub_machines" (
	"id" serial PRIMARY KEY NOT NULL,
	"machine_id" integer NOT NULL,
	"name" varchar NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "factories" ALTER COLUMN "created_at" SET DATA TYPE timestamp with time zone;--> statement-breakpoint
ALTER TABLE "factories" ALTER COLUMN "created_at" SET DEFAULT now();--> statement-breakpoint
ALTER TABLE "factories" ALTER COLUMN "updated_at" SET DATA TYPE timestamp with time zone;--> statement-breakpoint
ALTER TABLE "factories" ALTER COLUMN "updated_at" SET DEFAULT now();--> statement-breakpoint
ALTER TABLE "guidlines" ALTER COLUMN "created_at" SET DATA TYPE timestamp with time zone;--> statement-breakpoint
ALTER TABLE "guidlines" ALTER COLUMN "created_at" SET DEFAULT now();--> statement-breakpoint
ALTER TABLE "guidlines" ALTER COLUMN "updated_at" SET DATA TYPE timestamp with time zone;--> statement-breakpoint
ALTER TABLE "guidlines" ALTER COLUMN "updated_at" SET DEFAULT now();--> statement-breakpoint
ALTER TABLE "areas" ADD CONSTRAINT "areas_factory_id_factories_id_fk" FOREIGN KEY ("factory_id") REFERENCES "public"."factories"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lines" ADD CONSTRAINT "lines_area_id_areas_id_fk" FOREIGN KEY ("area_id") REFERENCES "public"."areas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lines_to_skus" ADD CONSTRAINT "lines_to_skus_line_id_lines_id_fk" FOREIGN KEY ("line_id") REFERENCES "public"."lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "lines_to_skus" ADD CONSTRAINT "lines_to_skus_sku_id_skus_id_fk" FOREIGN KEY ("sku_id") REFERENCES "public"."skus"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "machines" ADD CONSTRAINT "machines_line_id_lines_id_fk" FOREIGN KEY ("line_id") REFERENCES "public"."lines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reject_reason_to_area" ADD CONSTRAINT "reject_reason_to_area_reject_reason_id_reject_reasons_id_fk" FOREIGN KEY ("reject_reason_id") REFERENCES "public"."reject_reasons"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reject_reason_to_area" ADD CONSTRAINT "reject_reason_to_area_area_id_areas_id_fk" FOREIGN KEY ("area_id") REFERENCES "public"."areas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reject_reason_to_sku" ADD CONSTRAINT "reject_reason_to_sku_reject_reason_id_reject_reasons_id_fk" FOREIGN KEY ("reject_reason_id") REFERENCES "public"."reject_reasons"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "reject_reason_to_sku" ADD CONSTRAINT "reject_reason_to_sku_sku_id_skus_id_fk" FOREIGN KEY ("sku_id") REFERENCES "public"."skus"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "skus" ADD CONSTRAINT "skus_area_id_areas_id_fk" FOREIGN KEY ("area_id") REFERENCES "public"."areas"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sku_conversions" ADD CONSTRAINT "sku_conversions_sku_id_skus_id_fk" FOREIGN KEY ("sku_id") REFERENCES "public"."skus"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sku_packagings" ADD CONSTRAINT "sku_packagings_sku_id_skus_id_fk" FOREIGN KEY ("sku_id") REFERENCES "public"."skus"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sub_machines" ADD CONSTRAINT "sub_machines_machine_id_machines_id_fk" FOREIGN KEY ("machine_id") REFERENCES "public"."machines"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "reject_reason_to_area_reject_reason_id_idx" ON "reject_reason_to_area" USING btree ("reject_reason_id");--> statement-breakpoint
CREATE INDEX "reject_reason_to_area_area_id_idx" ON "reject_reason_to_area" USING btree ("area_id");--> statement-breakpoint
CREATE INDEX "reject_reason_to_sku_reject_reason_id_idx" ON "reject_reason_to_sku" USING btree ("reject_reason_id");--> statement-breakpoint
CREATE INDEX "reject_reason_to_sku_sku_id_idx" ON "reject_reason_to_sku" USING btree ("sku_id");