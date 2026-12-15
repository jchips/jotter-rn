const appIcons = (COLORS) => {
  const text = COLORS.text.substring(1);
  const text2 = COLORS.text2.substring(1);
  const themeBtn = COLORS.themeBtn.substring(1);
  const themePurpleText = COLORS.themePurpleText.substring(1);
  const white = COLORS.white.substring(1);
  const noteMoreBtn = COLORS.noteMoreBtn.substring(1);

  const iconSize = 100;
  const icons = {
    folder: `https://img.icons8.com/material-outlined/${iconSize}/${themePurpleText}/folder-invoices--v1.png`,
    note: `https://img.icons8.com/material-outlined/${iconSize}/${themePurpleText}/file.png`,
    show: `https://img.icons8.com/material-outlined/${iconSize}/${text2}/visible--v1.png`,
    hide: `https://img.icons8.com/material-outlined/${iconSize}/${text2}/invisible.png`,
    undo: `https://img.icons8.com/material-outlined/${iconSize}/${themeBtn}/undo.png`,
    redo: `https://img.icons8.com/material-outlined/${iconSize}/${themeBtn}/redo.png`,
    save: `https://img.icons8.com/material-outlined/${iconSize}/${themeBtn}/save.png`,
    edit: `https://img.icons8.com/material-outlined/${iconSize}/${white}/edit--v1.png`,
    folderMore: `https://img.icons8.com/material-outlined/${iconSize}/${themeBtn}/more.png`,
    noteMore: `https://img.icons8.com/material-outlined/${iconSize}/${noteMoreBtn}/more.png`,
    add: `https://img.icons8.com/material-outlined/${iconSize}/${white}/plus-math--v1.png`,
    rename: `https://img.icons8.com/material-outlined/${iconSize}/${themePurpleText}/rename.png`,
    details: `https://img.icons8.com/material-outlined/${iconSize}/${themePurpleText}/info--v1.png`,
    copy: `https://img.icons8.com/material-outlined/${iconSize}/${themePurpleText}/copy.png`,
    move: `https://img.icons8.com/material-outlined/${iconSize}/${themePurpleText}/reorder.png`,
    delete: `https://img.icons8.com/material-outlined/${iconSize}/${themePurpleText}/trash--v1.png`,
    expandArrow: `https://img.icons8.com/material-outlined/${iconSize}/${themeBtn}/expand-arrow--v1.png`,
    collapseArrow: `https://img.icons8.com/material-outlined/${iconSize}/${themeBtn}/collapse-arrow.png`,
    rows: `https://img.icons8.com/material-outlined/${iconSize}/${themeBtn}/rows.png`,
    grid2: `https://img.icons8.com/material-outlined/${iconSize}/${themeBtn}/grid-2.png`,
    sortingArrows: `https://img.icons8.com/material-outlined/${iconSize}/${themeBtn}/sorting-arrows.png`,
  };
  return icons;
};

export default appIcons;
