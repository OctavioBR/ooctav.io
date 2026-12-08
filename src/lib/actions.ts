export const ACTION_ICONS = {
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
  chrome:
    '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/>' +
    '<line x1="21.17" x2="12" y1="8" y2="8"/><line x1="3.95" x2="8.54" y1="6.06" y2="14"/>' +
    '<line x1="10.88" x2="15.46" y1="21.94" y2="15.88"/>',
  download: '<path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/>',
}
export type ActionIcon = keyof typeof ACTION_ICONS
export const ACTION_ICON_IDS = Object.keys(ACTION_ICONS) as [ActionIcon, ...ActionIcon[]]
