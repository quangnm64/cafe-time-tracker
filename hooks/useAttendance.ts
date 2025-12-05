import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';

export interface AttendanceRecord {
    id: string;
    employeeId: string;
    type: 'CHECK_IN' | 'CHECK_OUT';
    timestamp: string;
    location?: string;
    status: 'OnTime' | 'Late' | 'EarlyLeave';
}

export function useAttendance() {
    const { user } = useAuth();
    const [isCheckedIn, setIsCheckedIn] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [lastRecord, setLastRecord] = useState<AttendanceRecord | null>(null);
    const [history, setHistory] = useState<AttendanceRecord[]>([]);

    useEffect(() => {
        // Check local storage or fetch initial state
        const storedStatus = localStorage.getItem('isCheckedIn');
        if (storedStatus === 'true') {
            setIsCheckedIn(true);
        }
    }, []);

    const clockIn = async () => {
        if (!user) return;
        setIsLoading(true);
        try {
            const timestamp = new Date().toISOString();
            const response = await fetch('/api/attendance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    employeeId: user.id,
                    type: 'CHECK_IN',
                    timestamp,
                }),
            });
            const data = await response.json();
            if (data.success) {
                setIsCheckedIn(true);
                setLastRecord(data.data);
                localStorage.setItem('isCheckedIn', 'true');
                // Refresh history
                fetchHistory();
            }
        } catch (error) {
            console.error('Clock in failed', error);
        } finally {
            setIsLoading(false);
        }
    };

    const clockOut = async () => {
        if (!user) return;
        setIsLoading(true);
        try {
            const timestamp = new Date().toISOString();
            const response = await fetch('/api/attendance', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    employeeId: user.id,
                    type: 'CHECK_OUT',
                    timestamp,
                }),
            });
            const data = await response.json();
            if (data.success) {
                setIsCheckedIn(false);
                setLastRecord(data.data);
                localStorage.setItem('isCheckedIn', 'false');
                // Refresh history
                fetchHistory();
            }
        } catch (error) {
            console.error('Clock out failed', error);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchHistory = async () => {
        try {
            const response = await fetch('/api/attendance');
            const data = await response.json();
            if (data.success) {
                setHistory(data.data);
            }
        } catch (error) {
            console.error('Failed to fetch history', error);
        }
    };

    useEffect(() => {
        fetchHistory();
    }, []);

    return {
        isCheckedIn,
        isLoading,
        lastRecord,
        history,
        clockIn,
        clockOut,
    };
}
