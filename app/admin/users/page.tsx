import { clerkClient } from "@clerk/nextjs/server";
import { setUserRole } from "../actions";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const client = await clerkClient();
  const { data: users, totalCount } = await client.users.getUserList({
    limit: 100,
    orderBy: "-created_at",
  });

  return (
    <section>
      <h1 className="text-[clamp(32px,3.4vw,44px)] leading-tight font-medium">
        Registered Users{" "}
        <span className="text-lg font-normal text-[#5c5e62]">
          ({totalCount} total · latest 100)
        </span>
      </h1>

      <div className="mt-8 overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-[#e2e3e3] text-left text-[#5c5e62]">
              <th className="py-3 pr-4 font-medium">Joined</th>
              <th className="py-3 pr-4 font-medium">Name</th>
              <th className="py-3 pr-4 font-medium">Email</th>
              <th className="py-3 pr-4 font-medium">Verified</th>
              <th className="py-3 pr-4 font-medium">Last sign-in</th>
              <th className="py-3 pr-4 font-medium">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const email = u.primaryEmailAddress?.emailAddress ?? "—";
              const verified =
                u.primaryEmailAddress?.verification?.status === "verified";
              const name =
                [u.firstName, u.lastName].filter(Boolean).join(" ") || "—";
              const role =
                (u.publicMetadata as { role?: string }).role ?? "user";

              return (
                <tr key={u.id} className="border-b border-[#f0f0f0]">
                  <td className="py-3 pr-4">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="py-3 pr-4">{name}</td>
                  <td className="py-3 pr-4">{email}</td>
                  <td className="py-3 pr-4">{verified ? "Yes" : "No"}</td>
                  <td className="py-3 pr-4">
                    {u.lastSignInAt
                      ? new Date(u.lastSignInAt).toLocaleDateString()
                      : "Never"}
                  </td>
                  <td className="py-3 pr-4">
                    <form action={setUserRole} className="flex gap-2">
                      <input type="hidden" name="userId" value={u.id} />
                      <select
                        name="role"
                        defaultValue={role}
                        className="border border-[#d0d1d2] px-2 py-1 text-xs"
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                      <button className="border border-[#171a20] px-2 py-1 text-xs">
                        Save
                      </button>
                    </form>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {users.length === 0 && (
          <p className="mt-4 text-sm text-[#5c5e62]">
            No registered users yet.
          </p>
        )}
      </div>
    </section>
  );
}
