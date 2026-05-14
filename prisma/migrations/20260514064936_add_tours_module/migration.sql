-- AlterTable
ALTER TABLE "admin_users" ALTER COLUMN "id" SET DEFAULT gen_random_uuid()::TEXT;

-- CreateTable
CREATE TABLE "tours" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "slug" VARCHAR(200) NOT NULL,
    "category" VARCHAR(30),
    "duration_days" INTEGER,
    "duration_hours" INTEGER,
    "difficulty" INTEGER,
    "min_group_size" INTEGER NOT NULL DEFAULT 1,
    "max_group_size" INTEGER NOT NULL DEFAULT 15,
    "price_per_person" DECIMAL(10,2) NOT NULL,
    "discount_3_5_pax" DECIMAL(5,2) NOT NULL DEFAULT 10.00,
    "discount_6_plus" DECIMAL(5,2) NOT NULL DEFAULT 20.00,
    "best_seasons" TEXT[],
    "thumbnail_url" TEXT,
    "status" VARCHAR(20) NOT NULL DEFAULT 'draft',
    "total_bookings" INTEGER NOT NULL DEFAULT 0,
    "total_revenue" DECIMAL(10,2) NOT NULL DEFAULT 0,
    "avg_rating" DECIMAL(3,2) NOT NULL DEFAULT 0,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tours_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tour_translations" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "tour_id" TEXT NOT NULL,
    "language" VARCHAR(10) NOT NULL,
    "name" VARCHAR(200),
    "short_description" TEXT,
    "full_description" TEXT,
    "meeting_point" TEXT,
    "meta_title" VARCHAR(200),
    "meta_description" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tour_translations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "tour_availability" (
    "id" TEXT NOT NULL DEFAULT gen_random_uuid()::text,
    "tour_id" TEXT NOT NULL,
    "date" DATE NOT NULL,
    "available_seats" INTEGER NOT NULL,
    "booked_seats" INTEGER NOT NULL DEFAULT 0,
    "special_price" DECIMAL(10,2),
    "status" VARCHAR(20) NOT NULL DEFAULT 'available',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "tour_availability_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "tours_slug_key" ON "tours"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "tour_translations_tour_id_language_key" ON "tour_translations"("tour_id", "language");

-- CreateIndex
CREATE UNIQUE INDEX "tour_availability_tour_id_date_key" ON "tour_availability"("tour_id", "date");

-- AddForeignKey
ALTER TABLE "tour_translations" ADD CONSTRAINT "tour_translations_tour_id_fkey" FOREIGN KEY ("tour_id") REFERENCES "tours"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "tour_availability" ADD CONSTRAINT "tour_availability_tour_id_fkey" FOREIGN KEY ("tour_id") REFERENCES "tours"("id") ON DELETE CASCADE ON UPDATE CASCADE;
