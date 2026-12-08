import { prisma } from "@/lib/prisma";
import { saveVehicle } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminVehiclesPage() {
  const vehicles = await prisma.vehicle.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <section>
      <h1 className="text-[clamp(32px,3.4vw,44px)] leading-tight font-medium">
        Vehicle Editions
      </h1>
      <p className="mt-2 max-w-[560px] text-sm text-[#5c5e62]">
        Edit public descriptions and indicative pricing. A disabled edition is
        hidden from the collection.
      </p>

      <div className="mt-8 flex flex-col gap-6">
        {vehicles.map((v) => (
          <form
            action={saveVehicle}
            key={v.id}
            className="rounded-[4px] border border-[#e2e3e3] p-6"
          >
            <input type="hidden" name="slug" value={v.slug} />
            <div className="flex items-center justify-between">
              <strong>{v.slug}</strong>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  name="active"
                  defaultChecked={v.active}
                />
                Visible
              </label>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4">
              <Field name="name" label="Name" defaultValue={v.name} />
              <Field
                name="edition"
                label="Edition label"
                defaultValue={v.edition}
              />
              <Field
                name="price"
                label="Indicative price (USD)"
                defaultValue={v.price}
              />
              <Field
                name="deposit"
                label="Initial deposit (USD)"
                defaultValue={v.deposit}
              />
            </div>

            <div className="mt-4 flex flex-col gap-1.5">
              <label className="text-xs text-[#5c5e62]">Description</label>
              <textarea
                name="description"
                defaultValue={v.description}
                rows={2}
                className="border border-[#d0d1d2] p-2 text-sm"
              />
            </div>

            <button className="mt-4 border border-[#171a20] px-4 py-2 text-xs">
              Save edition
            </button>
          </form>
        ))}
      </div>
    </section>
  );
}

function Field({
  name,
  label,
  defaultValue,
}: {
  name: string;
  label: string;
  defaultValue: string | number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs text-[#5c5e62]">{label}</label>
      <input
        name={name}
        defaultValue={defaultValue}
        required
        className="border border-[#d0d1d2] p-2 text-sm"
      />
    </div>
  );
}
