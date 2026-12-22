import { Redirect } from 'expo-router';

import { useAuth } from '@/context/AuthContext';

export default function Index() {
    const { session, hasHousehold, loading, householdLoading } = useAuth();

    if (loading || householdLoading) {
        return null;
    }

    if (!session) {
        return <Redirect href="/sign-in" />;
    }

    if (!hasHousehold) {
        return <Redirect href="/onboarding" />;
    }

    return <Redirect href="/PersonalScreen" />;
}
