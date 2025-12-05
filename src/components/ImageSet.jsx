import React from "react";
import ImageItem from "./ImageItem";

const MAX = 4;
export default function ImageSet({ name, count, images = [] }) {

  const slots = [...images].slice(0, MAX);
  while (slots.length < MAX) slots.push(null);


  const groupHasError = slots.some((s) => s && s.error === true);

  return (
    <div className="card" role="region" aria-label={`${name} images`}>
      {groupHasError && <div className="group-error" title="One or more images failed">!</div>}

      <div className="card-head">
        <div className="card-title">{name}</div>
        <div className="card-sub">{`${count ?? slots.filter(Boolean).length} images`}</div>
      </div>

      <div className="image-row" style={{ minWidth: 260 }}>
        {slots.map((s, idx) => (
          <ImageItem key={idx} data={s} />
        ))}
      </div>
    </div>
  );
}
