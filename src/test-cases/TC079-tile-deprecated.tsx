import React from "react";
import { Card, CardBody, CardTitle } from "@patternfly/react-core";

export const TC079_TileDeprecated: React.FC = () => (
  <div>
    <Card isSelected><CardTitle>Tile 1</CardTitle><CardBody>Content 1</CardBody></Card>
    <Card><CardTitle>Tile 2</CardTitle><CardBody>Content 2</CardBody></Card>
  </div>
);
