import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { User } from "./User";
import { Trip } from "./Trip";

export enum OrderStatus {
    CREATED = "created",
    ASSIGNED = "assigned",
    PICKED_UP = "picked_up",
    DELIVERED = "delivered",
    CANCELLED = "cancelled"
}

@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column()
    user_id!: number;

    @ManyToOne(() => User)
    @JoinColumn({ name: "user_id" })
    user!: User;

    @Column("simple-json")
    pickup_location!: { lat: number; lng: number; address: string };

    @Column("simple-json")
    drop_location!: { lat: number; lng: number; address: string };

    @Column()
    vehicle_type!: string;

    @Column({ default: false })
    is_shared!: boolean;

    @Column({ type: "decimal", precision: 10, scale: 2 })
    price!: number;

    @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
    distance_km!: number;

    @Column({
        type: "enum",
        enum: OrderStatus,
        default: OrderStatus.CREATED
    })
    status!: OrderStatus;

    @Column({ nullable: true })
    trip_id?: number;

    @ManyToOne(() => Trip, (trip) => trip.orders)
    @JoinColumn({ name: "trip_id" })
    trip?: Trip;

    @CreateDateColumn()
    created_at!: Date;

    @UpdateDateColumn()
    updated_at!: Date;
}
