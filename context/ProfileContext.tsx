import { useAuth } from '@/context/AuthContext';
import { supabase } from '@/lib/supabase';
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode
} from 'react';

type ProfileContextValue = {
    profile: Profile | null;
    updateMonthlyIncome: (cents: number) => Promise<{ error: Error | null }>;
};

type Profile = {
    id: string,
    monthly_income_cents: number | null,
    display_name: string | null

};
const ProfileContext = createContext<ProfileContextValue | null>(null);

export function ProfileProvider({ children }: { children: ReactNode }) {
    const { session } = useAuth();

    const [profile, setProfile] = useState<Profile | null>(null);


    const loadProfile = useCallback(async () => {
        if (!session?.user) {
            setProfile(null);
            return;
        }
        const { data: profileData, error: profileError } = await
            supabase
                .from('profiles')
                .select('id, monthly_income_cents, display_name')
                .eq('id', session?.user.id)
                .maybeSingle();

        if (profileError) {
            console.error('Error fetching member profile:', profileError.message);
            return;
        }

        setProfile(profileData);

    }, [session?.user?.id]);

    const updateMonthlyIncome = useCallback(async (cents: number) => {
        if (!profile) {
            return { error: new Error('No Profile') };
        }

        const { error } = await supabase
            .from('profiles')
            .update({ monthly_income_cents: cents })
            .eq('id', profile.id)

        if (error) {
            return { error };
        }

        setProfile({ ...profile, monthly_income_cents: cents });
        return { error: null };

    }, [profile]);

    useEffect(() => {
        loadProfile();
    }, [loadProfile]);

    const value = useMemo<ProfileContextValue>(() => ({
        profile,
        updateMonthlyIncome,
    }), [profile, updateMonthlyIncome]);

    return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>

}

export function useProfile() {
    const ctx = useContext(ProfileContext);
    if (!ctx) throw new Error('useProfile must be used within ProfileProvider');
    return ctx;
} 