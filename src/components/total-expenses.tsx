// Beautiful by design
import { useExpenseStore } from '@/store/expenses';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

export function TotalExpenses() {
  const totalExpenses = useExpenseStore((state) => state.getTotalExpenses());

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Total Expenses</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-bold text-primary">${totalExpenses.toFixed(2)}</p>
      </CardContent>
    </Card>
  );
}
