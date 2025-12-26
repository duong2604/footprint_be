import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateProduct1766732085165 implements MigrationInterface {
  name = 'CreateProduct1766732085165';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "products" ("id" varchar2(36), "name" varchar2(255) NOT NULL, "description" varchar2(255) NOT NULL, "image" varchar2(255) NOT NULL, "price" number NOT NULL, "created_at" timestamp DEFAULT CURRENT_TIMESTAMP NOT NULL, "updated_at" timestamp DEFAULT CURRENT_TIMESTAMP NOT NULL, CONSTRAINT "PK_0806c755e0aca124e67c0cf6d7d" PRIMARY KEY ("id"))`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "products"`);
  }
}
