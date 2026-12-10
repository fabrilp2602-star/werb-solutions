import Image, { type ImageProps } from "next/image";

type ImageRatio = "wide" | "portrait" | "square" | "brand";

type SizedImageProps = Omit<ImageProps, "fill" | "width" | "height"> & {
  fill?: boolean;
  width?: number;
  height?: number;
  imageRatio?: ImageRatio;
};

const INTRINSIC_SIZES: Record<ImageRatio, { width: number; height: number }> = {
  wide: { width: 1600, height: 900 },
  portrait: { width: 900, height: 1600 },
  square: { width: 1000, height: 1000 },
  brand: { width: 1098, height: 341 },
};

/** Keeps fill-style layout while emitting intrinsic dimensions for crawlers and browsers. */
export default function SizedImage({
  fill = false,
  width,
  height,
  imageRatio = "wide",
  className,
  ...props
}: SizedImageProps) {
  const intrinsic = INTRINSIC_SIZES[imageRatio];

  return (
    <Image
      {...props}
      width={width ?? intrinsic.width}
      height={height ?? intrinsic.height}
      className={fill ? `absolute inset-0 h-full w-full ${className ?? ""}` : className}
    />
  );
}
