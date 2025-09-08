import React from "react";
import Image from "next/image";

export default function ImageGrid({ imageUrls = [] }) {
  if (imageUrls.length == 0) return null;

  let gridTemplate;
  if (imageUrls.length == 1) {
    gridTemplate = "1fr";
  } else if (imageUrls.length == 2) {
    gridTemplate = "1fr 1fr";
  } else {
    gridTemplate = "repeat(auto-fill, minmax(150px, 1fr))";
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: gridTemplate,
        gap: 10,
        marginTop: 12,
        justifyItems: "center", // Center items horizontally in the grid
        alignItems: "center", // Center items vertically in the grid
      }}
    >
      {imageUrls.map((url, idx) => (
        <div
          key={idx}
          style={{
            position: "relative",
            aspectRatio: "1/1",
            width: 250,
            height: 250,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Image
            src={url}
            alt={`Image ${idx + 1}`}
            fill
            style={{ objectFit: "cover", borderRadius: 8 }}
          />
        </div>
      ))}
    </div>
  );
}
