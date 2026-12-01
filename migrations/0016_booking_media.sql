ALTER TABLE event_bookings ADD COLUMN requirements text NOT NULL DEFAULT '' CHECK(length(requirements)<=500);
ALTER TABLE website_content ADD COLUMN hero_media text NOT NULL DEFAULT 'hero' CHECK(hero_media IN ('hero','paneer','chicken','dessert','interior'));
ALTER TABLE website_content ADD COLUMN ambience_media text NOT NULL DEFAULT 'interior' CHECK(ambience_media IN ('hero','paneer','chicken','dessert','interior'));
ALTER TABLE website_content ADD COLUMN gallery_one text NOT NULL DEFAULT 'interior' CHECK(gallery_one IN ('hero','paneer','chicken','dessert','interior'));
ALTER TABLE website_content ADD COLUMN gallery_two text NOT NULL DEFAULT 'paneer' CHECK(gallery_two IN ('hero','paneer','chicken','dessert','interior'));
ALTER TABLE website_content ADD COLUMN gallery_three text NOT NULL DEFAULT 'chicken' CHECK(gallery_three IN ('hero','paneer','chicken','dessert','interior'));
ALTER TABLE website_content ADD COLUMN show_gallery boolean NOT NULL DEFAULT true;
