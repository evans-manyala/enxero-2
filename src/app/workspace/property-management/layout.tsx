"use client";

export default function PropertyManagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-full w-full">
      <div className="mx-auto max-w-full px-8 sm:px-10 lg:px-14">
        {children}
      </div>
    </div>
  );
} 