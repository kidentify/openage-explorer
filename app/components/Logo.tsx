import Image from 'next/image';

interface LogoProps {
  className?: string;
}

export default function Logo({ className = '' }: LogoProps) {
  return (
    <Image
      src="/logo.png"
      alt="OpenAge Logo"
      width={200}
      height={48}
      className={`h-12 w-auto ${className}`}
      priority
    />
  );
}




