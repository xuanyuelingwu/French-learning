CREATE TABLE `favorites` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`itemType` enum('vocabulary','grammar') NOT NULL,
	`itemId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `favorites_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `grammar` (
	`id` int AUTO_INCREMENT NOT NULL,
	`category` varchar(50) NOT NULL,
	`title` varchar(200) NOT NULL,
	`content` text NOT NULL,
	`examples` text,
	`unit` varchar(10),
	`lesson` varchar(10),
	`order` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `grammar_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `learning_progress` (
	`id` int AUTO_INCREMENT NOT NULL,
	`userId` int NOT NULL,
	`itemType` enum('vocabulary','grammar','text') NOT NULL,
	`itemId` int NOT NULL,
	`completed` boolean NOT NULL DEFAULT false,
	`lastStudiedAt` timestamp NOT NULL DEFAULT (now()),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `learning_progress_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `texts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`unit` varchar(10) NOT NULL,
	`lesson` varchar(10) NOT NULL,
	`section` varchar(10),
	`title` varchar(200),
	`frenchText` text NOT NULL,
	`chineseText` text NOT NULL,
	`order` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `texts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `verb_conjugation` (
	`id` int AUTO_INCREMENT NOT NULL,
	`verb` varchar(100) NOT NULL,
	`chinese` varchar(200) NOT NULL,
	`group` enum('first','second','third') NOT NULL,
	`je` varchar(100),
	`tu` varchar(100),
	`il` varchar(100),
	`nous` varchar(100),
	`vous` varchar(100),
	`ils` varchar(100),
	`notes` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `verb_conjugation_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `vocabulary` (
	`id` int AUTO_INCREMENT NOT NULL,
	`unit` varchar(10) NOT NULL,
	`lesson` varchar(10) NOT NULL,
	`french` varchar(200) NOT NULL,
	`partOfSpeech` varchar(50),
	`chinese` text NOT NULL,
	`phonetic` varchar(100),
	`example` text,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `vocabulary_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
ALTER TABLE `favorites` ADD CONSTRAINT `favorites_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `learning_progress` ADD CONSTRAINT `learning_progress_userId_users_id_fk` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX `favorite_user_item_idx` ON `favorites` (`userId`,`itemType`,`itemId`);--> statement-breakpoint
CREATE INDEX `category_idx` ON `grammar` (`category`);--> statement-breakpoint
CREATE INDEX `grammar_unit_idx` ON `grammar` (`unit`);--> statement-breakpoint
CREATE INDEX `user_item_idx` ON `learning_progress` (`userId`,`itemType`,`itemId`);--> statement-breakpoint
CREATE INDEX `unit_lesson_idx` ON `texts` (`unit`,`lesson`);--> statement-breakpoint
CREATE INDEX `verb_idx` ON `verb_conjugation` (`verb`);--> statement-breakpoint
CREATE INDEX `group_idx` ON `verb_conjugation` (`group`);--> statement-breakpoint
CREATE INDEX `unit_idx` ON `vocabulary` (`unit`);--> statement-breakpoint
CREATE INDEX `lesson_idx` ON `vocabulary` (`lesson`);--> statement-breakpoint
CREATE INDEX `french_idx` ON `vocabulary` (`french`);