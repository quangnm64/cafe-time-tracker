export interface Shift {
    id: number;
    name: string;
    startTime: string; // HH:mm
    endTime: string;   // HH:mm
}

export const shifts: Shift[] = [
    { id: 1, name: 'Morning Shift', startTime: '06:00', endTime: '14:00' },
    { id: 2, name: 'Afternoon Shift', startTime: '14:00', endTime: '22:00' },
    { id: 3, name: 'Full Day', startTime: '08:00', endTime: '17:00' },
];
