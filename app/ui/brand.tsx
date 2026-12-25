import Link from "next/link";
import Image from "next/image";
import landscape from "@/public/palestine.webp";

export function Brand() {
  return (
    <Link className="brand" href="/">
      <Image width={43} height={43} src="/icon.svg" alt="" />
      دفتري
    </Link>
  );
}
export function Landscape() {
  return (
    <div className="landscape">
      <Image
        src={landscape}
        alt="دفتر وفنجان قهوة يطلّان على قرية فلسطينية وحقول الزيتون"
        fill
        preload
        placeholder="blur"
        sizes="(max-width: 820px) 95vw, 52vw"
      />
    </div>
  );
}
