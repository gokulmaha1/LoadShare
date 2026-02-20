import { AppDataSource } from "../config/data-source";
import { Order, OrderStatus } from "../models/Order";
import { User } from "../models/User";

export class OrderService {
    private orderRepository = AppDataSource.getRepository(Order);

    async createOrder(
        userId: number,
        pickup: { lat: number; lng: number; address: string },
        drop: { lat: number; lng: number; address: string },
        vehicleType: string,
        isShared: boolean
    ) {
        // Basic pricing logic (placeholder)
        const distanceV = Math.sqrt(
            Math.pow(drop.lat - pickup.lat, 2) + Math.pow(drop.lng - pickup.lng, 2)
        ); // Euclidean distance for now
        const distanceKm = distanceV * 111; // Approx conversion

        let price = 50 + distanceKm * 15; // Base 50 + 15/km
        if (isShared) {
            price = price * 0.7; // 30% discount
        }

        const order = this.orderRepository.create({
            user: { id: userId } as User,
            pickup_location: pickup,
            drop_location: drop,
            vehicle_type: vehicleType,
            is_shared: isShared,
            price: Math.round(price),
            distance_km: parseFloat(distanceKm.toFixed(2)),
            status: OrderStatus.CREATED
        });

        return this.orderRepository.save(order);
    }

    async getUserOrders(userId: number) {
        return this.orderRepository.find({
            where: { user: { id: userId } },
            order: { created_at: "DESC" },
            relations: ["trip", "trip.driver"]
        });
    }
}
