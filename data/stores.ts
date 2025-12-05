export interface Position {
    id: number;
    name: string;
    baseSalary: number;
}

export interface Store {
    id: number;
    name: string;
    address: string;
    phone: string;
}

export const positions: Position[] = [
    { id: 1, name: 'Store Manager', baseSalary: 15000000 },
    { id: 2, name: 'Barista', baseSalary: 8000000 },
    { id: 3, name: 'Server', baseSalary: 7000000 },
    { id: 4, name: 'Security', baseSalary: 6500000 },
];

export const stores: Store[] = [
    { id: 1, name: 'Coffee Track - District 1', address: '123 Nguyen Hue, D1, HCMC', phone: '02812345678' },
    { id: 2, name: 'Coffee Track - District 3', address: '456 Vo Van Tan, D3, HCMC', phone: '02887654321' },
];
