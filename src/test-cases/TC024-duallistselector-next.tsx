import React from "react";
// In PF5, the next DualListSelector was at @patternfly/react-core/next
// This test case verifies import path migration
import {
  DualListSelector,
  DualListSelectorPane,
  DualListSelectorList,
  DualListSelectorListItem,
  DualListSelectorControlsWrapper,
  DualListSelectorControl,
} from "@patternfly/react-core";

export const TC024_DualListSelectorNext: React.FC = () => (
  <DualListSelector>
    <DualListSelectorPane>
      <DualListSelectorList>
        <DualListSelectorListItem>Alpha</DualListSelectorListItem>
        <DualListSelectorListItem>Beta</DualListSelectorListItem>
      </DualListSelectorList>
    </DualListSelectorPane>
    <DualListSelectorControlsWrapper>
      <DualListSelectorControl isDisabled />
      <DualListSelectorControl isDisabled />
    </DualListSelectorControlsWrapper>
    <DualListSelectorPane isChosen>
      <DualListSelectorList>
        <DualListSelectorListItem>Gamma</DualListSelectorListItem>
      </DualListSelectorList>
    </DualListSelectorPane>
  </DualListSelector>
);
