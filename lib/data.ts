export type Measurement = {
    neck?: number;
    chest?: number;
    waist?: number;
    hips?: number;
    shoulder?: number;
    sleeveLength?: number;
    length?: number;
    inseam?: number;
    [key: string]: number | undefined;
};

export type OrderStatus = 'Cutting' | 'Stitching' | 'Ironing' | 'Packed';

export type Customer = {
    id: string;
    name: string;
    phone: string;
    email: string;
    measurements: Measurement;
    orderDate: string;
    expectedDeliveryDate: string;
    status: OrderStatus;
    password?: string; // For mock login
};

export type Tailor = {
    id: string;
    username: string;
    password?: string; // For mock login
};

export const MOCK_TAILORS: Tailor[] = [
    {
        id: 't1',
        username: 'master_tailor',
        password: 'password123',
    },
];

export const MOCK_CUSTOMERS: Customer[] = [
    {
        id: 'c1',
        name: 'Alice Johnson',
        phone: '555-0101',
        email: 'alice@example.com',
        measurements: {
            chest: 34,
            waist: 28,
            hips: 36,
            length: 40,
        },
        orderDate: '2023-10-25',
        expectedDeliveryDate: '2023-11-05',
        status: 'Stitching',
        password: 'user123',
    },
    {
        id: 'c2',
        name: 'Bob Smith',
        phone: '555-0102',
        email: 'bob@example.com',
        measurements: {
            neck: 16,
            chest: 42,
            waist: 36,
            shoulder: 18,
            sleeveLength: 25,
        },
        orderDate: '2023-10-28',
        expectedDeliveryDate: '2023-11-10',
        status: 'Cutting',
        password: 'user123',
    },
    {
        id: 'c3',
        name: 'Charlie Brown',
        phone: '555-0103',
        email: 'charlie@example.com',
        measurements: {
            waist: 32,
            inseam: 30,
        },
        orderDate: '2023-10-20',
        expectedDeliveryDate: '2023-10-30',
        status: 'Packed',
        password: 'user123',
    },
];
