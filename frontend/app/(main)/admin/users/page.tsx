'use client';

import { ErrorToaster } from "@/components/Toasts";
import UserCard from "@/components/user-card";
import { API } from "@/lib/getAPI";
import { UserItem, UsersList } from "@/lib/types";
import { useCallback, useEffect, useRef, useState } from "react";



export default function Users() {
  const [users, setUsers] = useState<UserItem[]>([])
  const [hasMore, setHasMore] = useState(true);
  const [pagesLoaded, setPagesLoaded] = useState(0);

  const cursorRef = useRef<string | null>(null);
  const loadingRef = useRef(false);
  const loaderRef = useRef<HTMLDivElement>(null);

  const handleBlockChange = useCallback((id: string, isBlocked: boolean) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, isBlocked } : u)));
  }, []);

  const loadMore = useCallback(async () => {
    console.log("hhhhh")
    if (loadingRef.current || !hasMore) return;

    loadingRef.current = true;

    let res;
    const params = new URLSearchParams({ limit: String(10) });
    if (cursorRef.current) params.set('cursor', String(cursorRef.current));

    try {
      res = await API<UsersList>(`users/all/users?${params}`);
    } catch (error) {
      ErrorToaster("hhhhhhhh1");
      loadingRef.current = false;
      return;
    }

    if (!res.ok) {
      ErrorToaster(res.error.message);
      loadingRef.current = false;
      return;
    }

    setUsers((prev) => [...prev, ...res.data.data]);
    cursorRef.current = res.data.nextCursor;
    setHasMore(res.data.hasMore);
    setPagesLoaded((n) => n + 1)

    loadingRef.current = false;

  }, [hasMore])

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) loadMore();
    }, { rootMargin: "200px" })

    observer.observe(loader);
    return () => observer.disconnect();
  }, [loadMore, hasMore, pagesLoaded])

  return (
    <div>
      <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-2">
        {users.map((user) => (
          <UserCard key={user.id} user={user} onBlockChange={handleBlockChange} />
        ))}
      </div>
      <div ref={loaderRef} className="text-center p-4 text-gray-400">
        {!hasMore ? 'No more Users' : "Loading ..."}</div>
    </div>
  )
}