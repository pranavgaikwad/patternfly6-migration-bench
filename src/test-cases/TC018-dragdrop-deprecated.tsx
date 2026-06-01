import React from "react";
import { DragDropSort, DraggableObject } from "@patternfly/react-drag-drop";

export const TC018_DragDropDeprecated: React.FC = () => {
  const [items, setItems] = React.useState<DraggableObject[]>([
    { id: "1", content: "Item 1" },
    { id: "2", content: "Item 2" },
  ]);

  return (
    <DragDropSort
      items={items}
      onDrop={(_event, newItems) => setItems(newItems)}
    />
  );
};
