-- CreateTable
CREATE TABLE `EstimateRequest` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `reference` VARCHAR(20) NOT NULL,
    `company` VARCHAR(160) NOT NULL,
    `email` VARCHAR(254) NOT NULL,
    `whatsapp` VARCHAR(20) NOT NULL,
    `industry` VARCHAR(40) NOT NULL,
    `units` INTEGER NOT NULL,
    `style` VARCHAR(40) NOT NULL,
    `estimateMin` INTEGER NULL,
    `estimateMax` INTEGER NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    UNIQUE INDEX `EstimateRequest_reference_key`(`reference`),
    INDEX `EstimateRequest_createdAt_idx`(`createdAt`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
