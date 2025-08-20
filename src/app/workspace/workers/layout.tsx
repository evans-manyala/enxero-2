"use client";

export default function WorkersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="h-full w-full">
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-8">
        {children}
      </div>
    </div>
  );
} 