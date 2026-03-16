import { useState } from "react";
import type { Todo } from './FormFeed';

export interface Props {
  editTarget: Todo |null,
  onAdd: (desc: string) => void,
  onEdit: (desc: string) => void,
  onCancel: () => void
}

export default function TodoForm({editTarget, onAdd, onEdit, onCancel}: Props) {

  const [value, setValue] = useState(editTarget?.desc ?? "");

  function handleSubmit() {
    if (value === "") return;
    return editTarget ? onEdit(value) : onAdd(value);
  }

  return (
    <>
          <h3 className="text-2xl font-bold mb-4">Todo List</h3>
          <div className="flex gap-2 mb-4">
            <input
              className="border-2 rounded-2xl py-2 px-4"
              type="text"
              placeholder="Tambah Todo"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />

            <button
              className="bg-blue-600 text-white font-medium p-4 rounded-2xl hover:bg-blue-500 active:bg-blue-200 active:text-blue-700"
              onClick={handleSubmit}
            >
              {editTarget ? "Update" : "Add"}
            </button>
            <button
              className="bg-orange-600 text-white font-medium p-4 rounded-2xl hover:bg-orange-500 active:bg-blue-200 active:text-orange-700"
              onClick={onCancel}
            >
              Cancel
            </button>
          </div>
        </>
  )
}
