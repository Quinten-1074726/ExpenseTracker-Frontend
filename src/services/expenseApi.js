const API_BASE = "http://145.24.237.232:8001";

export async function getExpenses({ page = 1, limit } = {}) {
  const params = new URLSearchParams();

  params.set("page", String(page));

  if (limit !== undefined && limit !== null && limit !== "") {
    params.set("limit", String(limit));
  }

  const url = `${API_BASE}/expenses?${params.toString()}`;

  const res = await fetch(url, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) throw new Error(`Failed to fetch expenses (${res.status})`);

  const data = await res.json();

  return {
    items: data.items ?? [],
    links: data._links ?? {},
    pagination: data.pagination ?? null,
  };
}

export async function getExpenseById(id) {
  const res = await fetch(`${API_BASE}/expenses/${id}`, {
    headers: { Accept: "application/json" },
  });

  if (res.status === 404) {
    const err = new Error("Not Found");
    err.status = 404;
    throw err;
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch expense (${res.status})`);
  }

  return res.json();
}

export async function createExpense(data) {
  const res = await fetch(`${API_BASE}/expenses`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const text = await res.text(); 
    throw new Error(`Create failed (${res.status}): ${text}`);
  }

  return res.json();
}

export async function updateExpense(id, data) {
  const res = await fetch(`${API_BASE}/expenses/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Update failed (${res.status})`);
  return res.json();
}

export async function deleteExpense(id) {
  const res = await fetch(`${API_BASE}/expenses/${id}`, {
    method: "DELETE",
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Delete failed (${res.status})`);
  return true;
}

export async function getAllExpenses() {
  const res = await fetch(`${API_BASE}/expenses?page=1`, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) throw new Error(`Failed to fetch all expenses (${res.status})`);

  const data = await res.json();
  return data.items ?? [];
}