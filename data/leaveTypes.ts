export interface LeaveType {
    id: number;
    name: string;
    description: string;
    daysAllowed: number;
}

export const leaveTypes: LeaveType[] = [
    { id: 1, name: 'Annual Leave', description: 'Paid time off for vacation or personal reasons', daysAllowed: 12 },
    { id: 2, name: 'Sick Leave', description: 'Paid time off for illness', daysAllowed: 10 },
    { id: 3, name: 'Unpaid Leave', description: 'Time off without pay', daysAllowed: 30 },
    { id: 4, name: 'Maternity/Paternity Leave', description: 'Parental leave', daysAllowed: 180 },
];
