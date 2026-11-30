import { useState } from 'react';
import { Button, Keyboard, ScrollView, StyleSheet, Text, TextInput } from 'react-native';

import { calculatePay, type PayResult } from '@/utils/pay';

const money = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });

// Show a dash until there is an amount to display.
function showMoney(amount?: number) {
  return amount === undefined ? '—' : money.format(amount);
}

// Collects the three inputs and shows the pay breakdown.
export default function MainScreen() {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [pay, setPay] = useState<PayResult | null>(null);
  const [error, setError] = useState('');

  // Clear the old result when any input changes.
  function clearResult() {
    setPay(null);
    setError('');
  }

  // Show either a validation message or the finished calculation.
  function handleCalculate() {
    Keyboard.dismiss();
    const result = calculatePay(hours, rate, taxRate);
    if (typeof result === 'string') {
      setError(result);
      setPay(null);
      return;
    }
    setError('');
    setPay(result);
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text>Hours worked</Text>
      <TextInput
        accessibilityLabel="Hours worked"
        style={styles.input}
        inputMode="decimal"
        value={hours}
        onChangeText={(text) => {
          setHours(text);
          clearResult();
        }}
      />

      <Text>Hourly rate ($)</Text>
      <TextInput
        accessibilityLabel="Hourly rate ($)"
        style={styles.input}
        inputMode="decimal"
        value={rate}
        onChangeText={(text) => {
          setRate(text);
          clearResult();
        }}
      />

      <Text>Tax rate (%)</Text>
      <TextInput
        accessibilityLabel="Tax rate (%)"
        style={styles.input}
        inputMode="decimal"
        value={taxRate}
        onChangeText={(text) => {
          setTaxRate(text);
          clearResult();
        }}
      />

      <Button title="Calculate pay" onPress={handleCalculate} />
      {error ? <Text style={styles.error} accessibilityLiveRegion="polite">{error}</Text> : null}

      <Text>Regular pay: {showMoney(pay?.regularPay)}</Text>
      <Text>Overtime pay: {showMoney(pay?.overtimePay)}</Text>
      <Text>Total pay: {showMoney(pay?.totalPay)}</Text>
      <Text>Tax: {showMoney(pay?.tax)}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: '#FFFFFF' },
  content: { padding: 20, gap: 10 },
  input: { borderWidth: 1, borderColor: '#777777', borderRadius: 4, padding: 10 },
  error: { color: '#A22229' },
});
