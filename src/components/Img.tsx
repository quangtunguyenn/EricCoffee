import Image from "next/image";
import images from "@/data/images.json";

export type ImageName = keyof typeof images;

type Props = {
  name: ImageName;
  alt: string;
  sizes: string;
  /** object-position, dùng để giữ người và chi tiết chính trong khung */
  focus?: string;
  preload?: boolean;
  className?: string;
};

export const imageSize = (name: ImageName) => images[name];

export default function Img({ name, alt, sizes, focus = "50% 35%", preload, className }: Props) {
  const { src, width, height, blur } = images[name];
  return (
    <Image
      src={src} width={width} height={height} alt={alt} sizes={sizes} quality={75}
      placeholder="blur" blurDataURL={blur} className={className} style={{ objectPosition: focus }}
      {...(preload ? { preload: true, fetchPriority: "high" as const } : {})}
    />
  );
}
