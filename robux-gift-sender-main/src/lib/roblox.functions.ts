import { createServerFn } from "@tanstack/react-start";

export const searchRobloxUsers = createServerFn({ method: "GET" })
  .inputValidator((d: { keyword: string }) => ({
    keyword: String(d.keyword || "").slice(0, 50),
  }))
  .handler(async ({ data }) => {
    const kw = data.keyword.trim();
    if (!kw) return [] as { id: number; name: string; displayName: string; avatar: string }[];

    const searchRes = await fetch(
      `https://users.roblox.com/v1/users/search?keyword=${encodeURIComponent(kw)}&limit=10`,
    );
    if (!searchRes.ok) return [];
    const search = (await searchRes.json()) as {
      data: { id: number; name: string; displayName: string }[];
    };
    const users = search.data || [];
    if (users.length === 0) return [];

    const ids = users.map((u) => u.id).join(",");
    const thumbRes = await fetch(
      `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${ids}&size=150x150&format=Png&isCircular=true`,
    );
    const thumbs = thumbRes.ok
      ? ((await thumbRes.json()) as { data: { targetId: number; imageUrl: string }[] })
      : { data: [] };
    const avatarMap = new Map(thumbs.data.map((t) => [t.targetId, t.imageUrl]));

    return users.map((u) => ({
      id: u.id,
      name: u.name,
      displayName: u.displayName,
      avatar: avatarMap.get(u.id) || "",
    }));
  });
