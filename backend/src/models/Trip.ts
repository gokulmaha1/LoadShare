import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToMany } from "typeorm";
import { Driver } from "./Driver";
import { Order } from "./Order";

export enum TripStatus {
    PLANNED = "planned",
    ASSIGNED = "assigned",
    STARTED = "started",
    COMPLETED = "completed",
    CANCELLED = "cancelled"
}

@Entity()
export class Trip {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ nullable: true })
    driver_id?: number;

    @ManyToOne(() => Driver, (driver) => driver.trips)
    @JoinColumn({ name: "driver_id" })
    driver?: Driver;

    @OneToMany(() => Order, (order) => order.trip)
    orders!: Order[];

    @Column({
        type: "enum",
        enum: TripStatus,
        default: TripStatus.PLANNED
    })
    status!: TripStatus;

    @Column("simple-json", { nullable: true })
    route_path?: { lat: number; lng: number }[];

    @Column({ type: "decimal", precision: 10, scale: 2, default: 0 })
    total_distance_km!: number;

    @CreateDateColumn()
    created_at!: Date;

    @UpdateDateColumn()
    updated_at!: Date;
}
