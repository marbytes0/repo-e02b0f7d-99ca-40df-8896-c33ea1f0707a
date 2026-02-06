// Beautiful by design
import { ExpenseForm } from "@/components/expense-form";
import { ExpenseList } from "@/components/expense-list";
import { TotalExpenses } from "@/components/total-expenses";
import { ThemeToggle } from "@/components/theme-toggle";

const Index = () => {
  return (
    <div className="min-h-screen background flex flex-col items-center p-8 gap-8">
      <header className="flex justify-between items-center w-full max-w-3xl">
        <h1 className="text-5xl font-heading font-bold text-foreground">Expense Tracker</h1>
        <ThemeToggle />
      </header>
      <main className="flex flex-col md:flex-row gap-8 w-full max-w-5xl">
        <div className="flex flex-col gap-8 flex-1">
          <ExpenseForm />
          <TotalExpenses />
        </div>
        <div className="flex-1">
          <ExpenseList />
        </div>
      </main>
    </div>
  );
};

export default Index;
