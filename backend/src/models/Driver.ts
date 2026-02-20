import { Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn, OneToMany } from "typeorm";
import { User } from "./User";
import { Trip } from "./Trip";

@Entity()
export class Driver {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    user_id!: number;

    @OneToOne(() => User)
    @JoinColumn({ name: "user_id" })
    user!: User;

    @Column({ default: false })
    is_verified!: boolean;

    @Column({ default: false })
    is_online!: boolean;

    @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
    current_lat!: number;

    @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
    current_lng!: number;

    @Column({ nullable: true })
    vehicle_type?: string;

    @Column({ nullable: true })
    vehicle_number?: string;

    @OneToMany(() => Trip, (trip) => trip.driver)
    trips!: Trip[];
}
