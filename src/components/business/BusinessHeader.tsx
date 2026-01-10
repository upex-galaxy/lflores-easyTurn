import Image from "next/image";
import type { Business } from "@/lib/types";

/**
 * Props for the BusinessHeader component.
 */
interface BusinessHeaderProps {
  /**
   * The business data to display.
   */
  business: Pick<Business, "name" | "logoUrl">;
}

/**
 * A component that displays the header for a business page,
 * including the logo and name.
 * @param {BusinessHeaderProps} props - The props for the component.
 */
export default function BusinessHeader({ business }: BusinessHeaderProps) {
  return (
    <div className="relative h-48 w-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
      {business.logoUrl && (
        <Image
          src={business.logoUrl}
          alt={`${business.name} Logo`}
          width={120}
          height={120}
          className="rounded-full border-4 border-white dark:border-gray-800 object-cover"
        />
      )}
      {!business.logoUrl && (
        <div className="w-32 h-32 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 text-4xl font-bold">
          {business.name.charAt(0)}
        </div>
      )}
      <h1 className="absolute bottom-4 text-white text-3xl font-bold drop-shadow-md">
        {business.name}
      </h1>
    </div>
  );
}
