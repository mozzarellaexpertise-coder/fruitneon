import { neon } from '@neondatabase/serverless';

export default function Page() {
  async function create(formData: FormData) {
    'use server';
    const sql = neon(process.env.DATABASE_URL!);
    const name = formData.get('name');

    // Insert into fruits table
    await sql`INSERT INTO fruits (name) VALUES (${name})`;
  }

  return (
    <main className="p-10">
      <h1 className="text-xl mb-4">Add a Fruit</h1>

      <form action={create} className="flex gap-2">
        <input
          name="name"
          placeholder="Fruit name"
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="bg-orange-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </form>
    </main>
  );
}