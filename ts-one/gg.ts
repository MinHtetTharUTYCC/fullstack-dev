enum OrderStatus {
    Pending = 'PENDING',
    Processing = 'PROCESSING',
    Shipped = 'SHIPPED',
    Delivered = 'DELIVERED',
    Cancelled = 'CANCELLED',
}

const myOrder: {
    id: number;
    name: string;
    status: OrderStatus;
} = {
    id: 12345,
    name: 'KFC Chicken Bucket',
    status: OrderStatus.Pending,
};

myOrder.status = OrderStatus.Processing; // Updating the order status to Processing
myOrder.status = OrderStatus.Shipped; // Updating the order status to Shipped
myOrder.status = OrderStatus.Delivered; // Updating the order status to Delivered
myOrder.status = OrderStatus.Cancelled; // Updating the order status to Cancelled
