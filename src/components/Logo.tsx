import Image from "next/image";
import logo from "../../public/brand/mokaliki-logo.png";

/** Mokaliki's official logo (orange on transparent — works on the dark header and footer). */
export function Logo({ className = "h-8 w-auto sm:h-9", priority = false }: { className?: string; priority?: boolean }) {
  return <Image src={logo} alt="Mokaliki" className={className} priority={priority} />;
}
