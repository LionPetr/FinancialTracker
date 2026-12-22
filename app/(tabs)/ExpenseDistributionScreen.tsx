import { Text, View } from '@/components/Themed';
import { palette } from '@/constants/Colors';
import { useProfile } from '@/context/ProfileContext';
import { useEffect, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, TextInput } from 'react-native';


export default function ExpenseDistributionScreen() {

    const { profile, updateMonthlyIncome } = useProfile();

    const [monthlyIncomeCents, setMonthlyIncomeCents] = useState(0);
    const [monthlyIncomeChanged, setMonthlyIncomeChanged] = useState(false);

    const handleIncomeChange = (text: string) => {
        const digits = text.replace(/\D/g, '');
        setMonthlyIncomeCents(parseInt(digits || '0', 10));
        setMonthlyIncomeChanged(true)
    };

    const handleIncomeSave = async () => {
        setMonthlyIncomeChanged(false);
        const { error } = await updateMonthlyIncome(Number(monthlyIncomeCents));
        if (error) {
            console.error('Error fetching monthly income:', error.message);
            return;
        }

    }

    useEffect(() => {
        if (profile && !monthlyIncomeChanged) {
            setMonthlyIncomeCents(profile.monthly_income_cents ?? 0);
        }
    }, [profile]);

    return (

        <View style={styles.container}>
            <Pressable style={styles.dismissArea} onPress={Keyboard.dismiss}>
                <View style={styles.row}>
                    <Text style={styles.label}>Income:</Text>
                    <View style={styles.inputBox}>
                        <Text style={styles.prefix}>$</Text>
                        <TextInput style={styles.input}
                            keyboardType="number-pad"
                            value={monthlyIncomeCents === 0 ? '' : String(monthlyIncomeCents)}
                            onChangeText={handleIncomeChange}
                        />
                    </View>
                </View>

                {
                    monthlyIncomeChanged && (

                        <Pressable style={styles.saveButton} onPress={() => {
                            Keyboard.dismiss();
                            handleIncomeSave();
                        }}>
                            <Text style={styles.saveButtonText}>Save</Text>

                        </Pressable>
                    )
                }
            </Pressable>
        </View >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 24,
        gap: 16,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    label: {
        fontSize: 16,
        width: 80,
    },
    input: {
        flex: 1,
        paddingVertical: 12,
        fontSize: 16,
    },
    inputBox: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderRadius: 8,
        borderColor: palette.brandSubtle,
        paddingHorizontal: 12,
    },
    prefix: {
        fontSize: 16,
        marginRight: 4,
    },
    dismissArea: {
        flex: 1,
    },
    saveButtonText: {
        color: palette.onBrand,
        fontSize: 16,
        fontWeight: '600',
        alignSelf: 'center',
    },
    saveButton: {
        backgroundColor: palette.brand,
        padding: 10,
        borderRadius: 8,
        marginTop: 20,
        width: '25%',
        alignSelf: 'center',
    },
})