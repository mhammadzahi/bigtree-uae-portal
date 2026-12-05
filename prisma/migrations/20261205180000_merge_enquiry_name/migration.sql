-- Replace first and last name with a single full name, keeping existing data.
ALTER TABLE `Enquiry` ADD COLUMN `fullName` VARCHAR(160) NOT NULL DEFAULT '';
UPDATE `Enquiry` SET `fullName` = CONCAT_WS(' ', `firstName`, `lastName`);
ALTER TABLE `Enquiry` ALTER COLUMN `fullName` DROP DEFAULT;
ALTER TABLE `Enquiry` DROP COLUMN `firstName`, DROP COLUMN `lastName`;
