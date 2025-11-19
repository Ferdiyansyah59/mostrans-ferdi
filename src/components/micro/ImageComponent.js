import Image from "next/image";
import React from "react";

const ImageComponent = ({
  src,
  className,
  alt,
  imageStyle,
  layout = "responsive",
  priority = false,
}) => {
  return (
    <div className={`${className}`}>
      <Image
        src={src}
        alt={alt}
        width={500}
        height={500}
        layout={layout}
        className={`object-cover ${imageStyle}`}
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
      />
    </div>
  );
};

export default ImageComponent;
