'use client';

import { usePathname } from 'next/navigation';

export default function FormLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const _pathname = usePathname();

  return (
    <div className="flex h-full">
      <div className="flex-1 overflow-auto">
        <div className="container mx-auto">
          {children}
        </div>
      </div>
    </div>
  );
} 