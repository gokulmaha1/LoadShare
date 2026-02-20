import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from "typeorm";

export enum UserType {
    CUSTOMER = "customer",
    ADMIN = "admin",
    DRIVER = "driver"
}

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    name!: string;

    @Column({ unique: true })
    phone!: string;

    @Column({
        type: "enum",
        enum: UserType,
        default: UserType.CUSTOMER
    })
    type!: UserType;

    @Column({ nullable: true })
    otp?: string;

    @Column({ nullable: true })
    otp_expiry?: Date;

    @CreateDateColumn()
    created_at!: Date;

    @UpdateDateColumn()
    updated_at!: Date;
}
