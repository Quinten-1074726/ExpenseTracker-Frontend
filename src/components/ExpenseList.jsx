import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses }) {
  if (!expenses?.length) {
    return (
      <div className="card">
        <p style={{ margin: 0 }}>Nog geen expenses. Maak er eentje aan via “New”.</p>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gap: 12, paddingBottom: 24 }}>
      {expenses.map((e) => {
        const key = e.id ?? e._id;
        return <ExpenseItem key={key} expense={e} />;
      })}
    </div>
  );
}
