import { Text, View } from '@/components/Themed';
import { palette } from '@/constants/Colors';
import { useProfile } from '@/context/ProfileContext';
import { useEffect, useState } from 'react';
import { Keyboard, Pressable, StyleSheet, TextInput } from 'react-native';


export default function ExpenseDistributionScreen() {

    const { profile, updateMonthlyIncome } = useProfile();
    const [monthlyIncomeChanged, setMonthlyIncomeChanged] = useState(false);
    const [incomeInput, setIncomeInput] = useState('');

    const handleIncomeChange = (text: string) => {
        setIncomeInput(formatIncomeInput(text));
        setMonthlyIncomeChanged(true);
    };

    const handleIncomeSave = async () => {
        setMonthlyIncomeChanged(false);
        const { error } = await updateMonthlyIncome(incomeInputToCents(incomeInput));
        if (error) {
            console.error('Error fetching monthly income:', error.message);
            return;
        }
    }

    function incomeInputToCents(text: string) {
        const cleaned = text.replace(/,/g, '');
        if (!cleaned) return 0;
        const [whole = '0', frac = ''] = cleaned.split('.');
        const dollars = parseInt(whole || '0', 10);
        const centsPart = parseInt((frac + '00').slice(0, 2), 10);
        return dollars * 100 + centsPart;
    }

    function formatIncomeInput(text: string) {
        const cleaned = text.replace(/[^\d.]/g, '');
        const firstDot = cleaned.indexOf('.');
        const raw =
            firstDot === -1
                ? cleaned
                : cleaned.slice(0, firstDot + 1) + cleaned.slice(firstDot + 1).replace(/\./g, '').slice(0, 2);
        const [whole = '', frac] = raw.split('.');
        const withCommas = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        if (raw.includes('.')) return `${withCommas}.${frac ?? ''}`;
        return withCommas;
    }

    function centsToIncomeInput(cents: number) {
        if (cents === 0) return '';
        const dollars = Math.floor(cents / 100);
        const frac = cents % 100;
        const whole = String(dollars).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        if (frac === 0) return whole;
        return `${whole}.${String(frac).padStart(2, '0')}`;
    }

    useEffect(() => {
        if (profile && !monthlyIncomeChanged) {
            setIncomeInput(centsToIncomeInput(profile.monthly_income_cents ?? 0));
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
                            keyboardType="decimal-pad"
                            value={incomeInput}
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