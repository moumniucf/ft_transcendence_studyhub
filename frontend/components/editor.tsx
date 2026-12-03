'use client'

import { Block, filterSuggestionItems, PartialBlock, type BlockNoteEditor } from "@blocknote/core";
import { BlockNoteView } from "@blocknote/mantine";
import {
  AddBlockButton,
  BasicTextStyleButton,
  CreateLinkButton,
  FormattingToolbar,
  FormattingToolbarController,
  getDefaultReactSlashMenuItems,
  SideMenu,
  SideMenuController,
  SuggestionMenuController,
  TextAlignButton,
  useCreateBlockNote,
  type DefaultReactSuggestionItem,
  type SideMenuProps,
} from "@blocknote/react";
import "@blocknote/mantine/style.css";

function CustomSideMenu(props: SideMenuProps) {
  return (
    <SideMenu {...props}>
      <AddBlockButton />
    </SideMenu>
  );
}

function getSlashMenuItems(editor: BlockNoteEditor): DefaultReactSuggestionItem[] {
  const { slash_menu } = editor.dictionary;
  const hiddenGroups = [slash_menu.image.group];
  const hiddenTitles = [slash_menu.table.title];

  const defaults = getDefaultReactSlashMenuItems(editor).filter(
    (item) => !hiddenGroups.includes(item.group ?? "") && !hiddenTitles.includes(item.title)
  );

  return [...defaults];
}

const CustomFormattingToolbar = () => (
  <FormattingToolbar >
    <BasicTextStyleButton basicTextStyle={"bold"} key={"boldStyleButton"} />
    <BasicTextStyleButton basicTextStyle={"italic"} key={"italicStyleButton"} />
    <BasicTextStyleButton
      basicTextStyle={"underline"}
      key={"underlineStyleButton"}
    />
    <BasicTextStyleButton basicTextStyle={"strike"} key={"strikeStyleButton"} />

    <TextAlignButton textAlignment={"left"} key={"textAlignLeftButton"} />
    <TextAlignButton textAlignment={"center"} key={"textAlignCenterButton"} />
    <TextAlignButton textAlignment={"right"} key={"textAlignRightButton"} />
    <CreateLinkButton key={"createLinkButton"} />
  </FormattingToolbar>
);

export default function Editor({
  initialContent,
  editable = false,
  onChange
}: {
  initialContent?: PartialBlock[],
  editable?: boolean,
  onChange?: (blocks: Block[]) => void
}) {
  const editor = useCreateBlockNote({ initialContent });

  return (
    <div className="min-h-40">
      <BlockNoteView
        editor={editor}
        editable={editable}
        theme="light"
        slashMenu={false}
        sideMenu={false}
        formattingToolbar={false}
        onChange={() => onChange?.(editor.document)}
      >
        <SuggestionMenuController
          triggerCharacter="/"
          getItems={async (query) => filterSuggestionItems(getSlashMenuItems(editor), query)}
        />
        <SideMenuController
          sideMenu={CustomSideMenu}
        />
        <FormattingToolbarController formattingToolbar={CustomFormattingToolbar} />
      </BlockNoteView>
    </div>
  );
}