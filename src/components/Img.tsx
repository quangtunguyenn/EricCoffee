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

/** Trong lúc chờ tải, ô ảnh mang màu trung bình của chính ảnh đó (tone trong images.json). */
export default function Img({ name, alt, sizes, focus = "50% 35%", preload, className }: Props) {
  const { src, width, height, tone } = images[name];
  return (
    <Image
      src={src} width={width} height={height} alt={alt} sizes={sizes} quality={75}
      className={className} style={{ objectPosition: focus, backgroundColor: tone }}
      {...(preload ? { preload: true, fetchPriority: "high" as const } : {})}
    />
  );
}
