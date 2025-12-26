import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity("products")
export class Product {
    @PrimaryGeneratedColumn("uuid")
    id: string;

    @Column({ type: "varchar2", length: 255 })
    name: string;
    
    @Column({ 
        type: "varchar2",
        length: 255
    })
    description: string;
    
    @Column({ type: "varchar2", length: 255 })
    image: string;
    
    @Column({ type: "number" })
    price: number;

    @CreateDateColumn({ type: "timestamp", name: "created_at" })
    createdAt: Date;

    @UpdateDateColumn({ type: "timestamp", name: "updated_at" })
    updatedAt: Date;
}

