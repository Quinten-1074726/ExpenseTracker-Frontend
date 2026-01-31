import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ExpenseForm from "../components/ExpenseForm.jsx";
import { createExpense, getExpenseById, updateExpense } from "../services/expenseApi";

export default function ExpenseFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [initialValues, setInitialValues] = useState({});
  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isEdit) return;

    getExpenseById(id)
      .then((data) => setInitialValues(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  async function handleSubmit(formData) {
    try {
      setError(null);
      setSubmitting(true);

      console.log("handleSubmit called:", formData); 

      if (isEdit) {
        await updateExpense(id, formData);
        navigate("/expenses"); 
      } else {
        await createExpense(formData);
        navigate("/expenses"); 
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div>
          <Link className="link" to="/expenses">← Terug</Link>
          <h2 style={{ margin: "10px 0 0" }}>{isEdit ? "Uitgave bewerken" : "Nieuwe uitgave"}</h2>
          <p className="text-muted" style={{ marginTop: 6 }}>
            Vul je uitgave in en klik op opslaan.
          </p>
        </div>
      </div>

      {error && <p style={{ color: "tomato" }}>{error}</p>}

      <div className="card">
        <ExpenseForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          submitting={submitting}
        />
      </div>
    </div>
  );
}
