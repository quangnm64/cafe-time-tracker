import { UserRole } from '../context/AuthContext';

export interface Employee {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    storeId: number;
    positionId: number;
    phone: string;
    joinDate: string;
    avatarUrl?: string;
}

export const employees: Employee[] = [
    {
        id: 'EMP001',
        name: 'Nguyen Van A',
        email: 'staff@coffeetrack.com',
        role: 'Staff',
        storeId: 1,
        positionId: 2, // Barista
        phone: '0901234567',
        joinDate: '2023-01-15',
        avatarUrl: '/images/avatars/user1.jpg'
    },
    {
        id: 'EMP002',
        name: 'Tran Thi B',
        email: 'manager@coffeetrack.com',
        role: 'Manager',
        storeId: 1,
        positionId: 1, // Store Manager
        phone: '0909876543',
        joinDate: '2022-06-01',
        avatarUrl: '/images/avatars/user2.jpg'
    },
    {
        id: 'EMP003',
        name: 'Le Van C',
        email: 'admin@coffeetrack.com',
        role: 'Admin',
        storeId: 0, // Head Office
        positionId: 1,
        phone: '0912345678',
        joinDate: '2022-01-01',
    }
];
