import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUsersColumns1777334075830 implements MigrationInterface {
    name = 'CreateUsersColumns1777334075830'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX \`User_authUser_key\` ON \`user\``);
        await queryRunner.query(`DROP INDEX \`User_email_key\` ON \`user\``);
        await queryRunner.query(`ALTER TABLE \`user\` DROP COLUMN \`name\``);
        await queryRunner.query(`ALTER TABLE \`user\` DROP COLUMN \`email\``);
        await queryRunner.query(`ALTER TABLE \`user\` DROP COLUMN \`createdAt\``);
        await queryRunner.query(`ALTER TABLE \`user\` DROP COLUMN \`authUser\``);
        await queryRunner.query(`ALTER TABLE \`user\` ADD \`firstName\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`user\` ADD \`lastName\` varchar(255) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`user\` ADD \`age\` int NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE \`user\` DROP COLUMN \`age\``);
        await queryRunner.query(`ALTER TABLE \`user\` DROP COLUMN \`lastName\``);
        await queryRunner.query(`ALTER TABLE \`user\` DROP COLUMN \`firstName\``);
        await queryRunner.query(`ALTER TABLE \`user\` ADD \`authUser\` int NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`user\` ADD \`createdAt\` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)`);
        await queryRunner.query(`ALTER TABLE \`user\` ADD \`email\` varchar(191) NOT NULL`);
        await queryRunner.query(`ALTER TABLE \`user\` ADD \`name\` varchar(191) NOT NULL`);
        await queryRunner.query(`CREATE UNIQUE INDEX \`User_email_key\` ON \`user\` (\`email\`)`);
        await queryRunner.query(`CREATE UNIQUE INDEX \`User_authUser_key\` ON \`user\` (\`authUser\`)`);
    }

}
