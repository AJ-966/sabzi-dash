"use client";

import AdminError from "@/components/admin/AdminError";

export default function ErrorBoundary(props: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <AdminError {...props} title="We couldn't load the admin overview." />;
}
