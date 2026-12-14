import { useState } from "react";
import { Plus, Pencil, Trash2, Tags, X, Check } from "lucide-react";
import {
  getAdminCategories,
  saveAdminCategories,
} from "../../utils/adminStorage";

export default function ManageCategories() {
  const [categories, setCategories] = useState(() => getAdminCategories());
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const persist = (next) => {
    setCategories(next);
    saveAdminCategories(next);
  };

  const submit = (event) => {
    event.preventDefault();

    const trimmed = name.trim();
    if (!trimmed) return;

    const duplicate = categories.some(
      (category) =>
        category.name.toLowerCase() === trimmed.toLowerCase() &&
        String(category.id) !== String(editingId),
    );

    if (duplicate) {
      setMessage("That category already exists.");
      return;
    }

    let next;

    if (editingId !== null) {
      next = categories.map((category) =>
        String(category.id) === String(editingId)
          ? { ...category, name: trimmed }
          : category,
      );
      setMessage("Category updated.");
    } else {
      next = [...categories, { id: `custom-${Date.now()}`, name: trimmed }];
      setMessage("Category added.");
    }

    persist(next);
    setName("");
    setEditingId(null);
  };

  const edit = (category) => {
    setEditingId(category.id);
    setName(category.name);
    setMessage("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setName("");
  };

  const remove = (category) => {
    if (!window.confirm(`Delete the category "${category.name}"?`)) return;

    const next = categories.filter(
      (item) => String(item.id) !== String(category.id),
    );

    persist(next);
    setMessage("Category deleted.");
    if (String(editingId) === String(category.id)) cancelEdit();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Job Categories</h1>
        <p className="mt-1 text-sm text-gray-500">
          Organize the types of jobs available on NepalJobs.
        </p>
      </div>

      <form
        onSubmit={submit}
        className="rounded-2xl border border-gray-100 bg-white p-5"
      >
        <h2 className="font-bold text-gray-900">
          {editingId !== null ? "Edit Category" : "Add New Category"}
        </h2>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter category name..."
            className="min-w-0 flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary-500"
          />

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-700"
          >
            {editingId !== null ? <Check size={17} /> : <Plus size={17} />}
            {editingId !== null ? "Save Changes" : "Add Category"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              onClick={cancelEdit}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600"
            >
              <X size={17} /> Cancel
            </button>
          )}
        </div>

        {message && (
          <p role="status" className="mt-3 text-sm text-primary-700">
            {message}
          </p>
        )}
      </form>

      <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-bold text-gray-900">
            All Categories ({categories.length})
          </h2>
        </div>

        {categories.length ? (
          <div className="divide-y divide-gray-100">
            {categories.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between gap-3 p-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-lg bg-primary-50 p-2.5 text-primary-600">
                    <Tags size={18} />
                  </div>
                  <span className="truncate text-sm font-medium text-gray-800">
                    {category.name}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => edit(category)}
                    aria-label={`Edit ${category.name}`}
                    className="rounded-lg border border-gray-200 p-2.5 text-gray-600 hover:bg-gray-50"
                  >
                    <Pencil size={16} />
                  </button>

                  <button
                    onClick={() => remove(category)}
                    aria-label={`Delete ${category.name}`}
                    className="rounded-lg border border-red-100 p-2.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="p-10 text-center text-sm text-gray-500">
            No categories have been added.
          </p>
        )}
      </section>
    </div>
  );
}
