import Image from 'next/image';

export function Logo({ size = 20 }: { size?: number }) {
  return (
    <Image
      src="/images/logo.png"
      alt="PolarTask Logo"
      width={size}
      height={size}
      className="object-contain"
    />
  );
}
