// The design system's icon set (ETE-69, ADR-004): one IconDef per icon. Add an icon by adding a
// constant and its name to IconName.
// Import only the icons a component uses: unused ones are dropped from the bundle.
import type { IconDef } from './icon-def';

export type IconName =
  | 'activity'
  | 'alarm'
  | 'alert'
  | 'align-left'
  | 'align-right'
  | 'archive'
  | 'arrow-down'
  | 'arrow-down-left'
  | 'arrow-left'
  | 'arrow-right'
  | 'arrow-up'
  | 'arrow-up-right'
  | 'at-sign'
  | 'award'
  | 'bag'
  | 'banknote'
  | 'bar-chart'
  | 'barcode'
  | 'battery'
  | 'bell'
  | 'bell-off'
  | 'bike'
  | 'bold'
  | 'book-open'
  | 'bookmark'
  | 'braces'
  | 'briefcase'
  | 'bug'
  | 'building'
  | 'calendar'
  | 'calendar-check'
  | 'camera'
  | 'car'
  | 'carrot'
  | 'cart'
  | 'check'
  | 'check-circle'
  | 'chevron-down'
  | 'chevron-left'
  | 'chevron-right'
  | 'chevron-up'
  | 'chevrons-down'
  | 'chevrons-left'
  | 'chevrons-right'
  | 'chevrons-up'
  | 'clipboard'
  | 'clock'
  | 'close'
  | 'close-circle'
  | 'cloud'
  | 'cloud-rain'
  | 'cloud-upload'
  | 'code'
  | 'coffee'
  | 'coins'
  | 'columns'
  | 'command'
  | 'compass'
  | 'contact'
  | 'copy'
  | 'cpu'
  | 'credit-card'
  | 'crop'
  | 'database'
  | 'download'
  | 'droplet'
  | 'dumbbell'
  | 'edit'
  | 'external-link'
  | 'eye'
  | 'eye-off'
  | 'file'
  | 'file-code'
  | 'file-plus'
  | 'file-text'
  | 'film'
  | 'filter'
  | 'flag'
  | 'flame'
  | 'folder'
  | 'folder-open'
  | 'folder-plus'
  | 'fruit'
  | 'gift'
  | 'git-branch'
  | 'git-commit'
  | 'git-merge'
  | 'git-pull-request'
  | 'github'
  | 'glass'
  | 'globe'
  | 'graduation-cap'
  | 'grid'
  | 'grip'
  | 'hash'
  | 'headphones'
  | 'heart'
  | 'heart-pulse'
  | 'help'
  | 'home'
  | 'hourglass'
  | 'image'
  | 'inbox'
  | 'info'
  | 'italic'
  | 'key'
  | 'keyboard'
  | 'laptop'
  | 'layers'
  | 'layout'
  | 'leaf'
  | 'lightbulb'
  | 'link'
  | 'linkedin'
  | 'list'
  | 'lock'
  | 'log-in'
  | 'logo'
  | 'logout'
  | 'mail'
  | 'mail-open'
  | 'map'
  | 'maximize'
  | 'medium'
  | 'megaphone'
  | 'menu'
  | 'message'
  | 'message-square'
  | 'mic'
  | 'mic-off'
  | 'minimize'
  | 'minus'
  | 'mobile'
  | 'monitor'
  | 'moon'
  | 'more'
  | 'more-vertical'
  | 'move'
  | 'music'
  | 'navigation'
  | 'newspaper'
  | 'package'
  | 'paperclip'
  | 'pause'
  | 'pen-nib'
  | 'percent'
  | 'phone'
  | 'phone-call'
  | 'pie-chart'
  | 'pill'
  | 'pin'
  | 'plane'
  | 'play'
  | 'play-circle'
  | 'plug'
  | 'plus'
  | 'plus-circle'
  | 'power'
  | 'printer'
  | 'quote'
  | 'receipt'
  | 'redo'
  | 'refresh'
  | 'resize'
  | 'rocket'
  | 'rss'
  | 'save'
  | 'scale'
  | 'scissors'
  | 'search'
  | 'send'
  | 'server'
  | 'settings'
  | 'share'
  | 'shield'
  | 'shield-check'
  | 'skip-back'
  | 'skip-forward'
  | 'sliders'
  | 'smile'
  | 'snowflake'
  | 'sort'
  | 'sparkles'
  | 'spinner'
  | 'star'
  | 'stop'
  | 'store'
  | 'sun'
  | 'tablet'
  | 'tag'
  | 'target'
  | 'terminal'
  | 'text-cursor'
  | 'thumbs-down'
  | 'thumbs-up'
  | 'ticket'
  | 'timer'
  | 'trash'
  | 'trending-up'
  | 'truck'
  | 'type'
  | 'underline'
  | 'undo'
  | 'unlock'
  | 'upload'
  | 'user'
  | 'user-check'
  | 'user-minus'
  | 'user-plus'
  | 'user-x'
  | 'users'
  | 'utensils'
  | 'video'
  | 'volume'
  | 'volume-off'
  | 'wallet'
  | 'warning'
  | 'watch'
  | 'whatsapp'
  | 'wifi'
  | 'wind'
  | 'workflow'
  | 'wrench'
  | 'x'
  | 'zap'
  | 'zoom-in'
  | 'zoom-out';

export const iconActivity: IconDef = {
  name: 'activity',
  d: 'M22 12L18 12L15 21L9 3L6 12L2 12',
  stroke: 1.5,
};
export const iconAlarm: IconDef = {
  name: 'alarm',
  d: 'M20 13C20 17.42 16.42 21 12 21C7.58 21 4 17.42 4 13C4 8.58 7.58 5 12 5C16.42 5 20 8.58 20 13M12 9L12 13L14 15M5 3L2 6M22 6L19 3',
  stroke: 1.5,
};
export const iconAlert: IconDef = {
  name: 'alert',
  d: 'M20.5 12C20.5 16.69 16.69 20.5 12 20.5C7.31 20.5 3.5 16.69 3.5 12C3.5 7.31 7.31 3.5 12 3.5C16.69 3.5 20.5 7.31 20.5 12M12 7.75L12 12.5M12 15.9L12 15.91',
  stroke: 1.5,
};
export const iconAlignLeft: IconDef = {
  name: 'align-left',
  d: 'M3 6L21 6M3 12L15 12M3 18L17 18',
  stroke: 1.5,
};
export const iconAlignRight: IconDef = {
  name: 'align-right',
  d: 'M21 6L3 6M21 12L9 12M21 18L7 18',
  stroke: 1.5,
};
export const iconArchive: IconDef = {
  name: 'archive',
  d: 'M4.5 4L19.5 4C20.33 4 21 4.67 21 5.5L21 7C21 7.83 20.33 8.5 19.5 8.5L4.5 8.5C3.67 8.5 3 7.83 3 7L3 5.5C3 4.67 3.67 4 4.5 4M5 8.5L5 18.5C5 19.6 5.9 20.5 7 20.5L17 20.5C18.1 20.5 19 19.6 19 18.5L19 8.5M10 12.5L14 12.5',
  stroke: 1.5,
};
export const iconArrowDown: IconDef = {
  name: 'arrow-down',
  d: 'M12 5L12 19M6.5 13.5L12 19L17.5 13.5',
  stroke: 1.5,
};
export const iconArrowDownLeft: IconDef = {
  name: 'arrow-down-left',
  d: 'M17 7L7 17M16 17L7 17L7 8',
  stroke: 1.5,
};
export const iconArrowLeft: IconDef = {
  name: 'arrow-left',
  d: 'M19 12L5 12M11 6L5 12L11 18',
  stroke: 1.5,
};
export const iconArrowRight: IconDef = {
  name: 'arrow-right',
  d: 'M5 12L19 12M13 6L19 12L13 18',
  stroke: 1.5,
};
export const iconArrowUp: IconDef = {
  name: 'arrow-up',
  d: 'M12 19L12 5M6.5 10.5L12 5L17.5 10.5',
  stroke: 1.5,
};
export const iconArrowUpRight: IconDef = {
  name: 'arrow-up-right',
  d: 'M7 17L17 7M8 7L17 7L17 16',
  stroke: 1.5,
};
export const iconAtSign: IconDef = {
  name: 'at-sign',
  d: 'M16 12C16 14.21 14.21 16 12 16C9.79 16 8 14.21 8 12C8 9.79 9.79 8 12 8C14.21 8 16 9.79 16 12M16 8L16 13C16 13.8 16.32 14.56 16.88 15.12C17.44 15.68 18.2 16 19 16C19.8 16 20.56 15.68 21.12 15.12C21.68 14.56 22 13.8 22 13L22 12C22 9.75 21.24 7.56 19.84 5.79C18.44 4.03 16.49 2.79 14.3 2.27C12.11 1.75 9.8 1.99 7.76 2.94C5.72 3.9 4.06 5.51 3.06 7.53C2.05 9.54 1.75 11.84 2.21 14.04C2.67 16.25 3.86 18.23 5.59 19.68C7.32 21.12 9.49 21.94 11.74 22C13.99 22.06 16.2 21.35 18 20',
  stroke: 1.5,
};
export const iconAward: IconDef = {
  name: 'award',
  d: 'M18 9C18 12.31 15.31 15 12 15C8.69 15 6 12.31 6 9C6 5.69 8.69 3 12 3C15.31 3 18 5.69 18 9M8.5 13.9L7 22L12 19L17 22L15.5 13.9',
  stroke: 1.5,
};
export const iconBag: IconDef = {
  name: 'bag',
  d: 'M6 2L3 6L3 20C3 20.53 3.21 21.04 3.59 21.41C3.96 21.79 4.47 22 5 22L19 22C19.53 22 20.04 21.79 20.41 21.41C20.79 21.04 21 20.53 21 20L21 6L18 2L6 2M3 6L21 6M16 10C16 11.06 15.58 12.08 14.83 12.83C14.08 13.58 13.06 14 12 14C10.94 14 9.92 13.58 9.17 12.83C8.42 12.08 8 11.06 8 10',
  stroke: 1.5,
};
export const iconBanknote: IconDef = {
  name: 'banknote',
  d: 'M4 6L20 6C21.1 6 22 6.9 22 8L22 16C22 17.1 21.1 18 20 18L4 18C2.9 18 2 17.1 2 16L2 8C2 6.9 2.9 6 4 6M14.5 12C14.5 13.38 13.38 14.5 12 14.5C10.62 14.5 9.5 13.38 9.5 12C9.5 10.62 10.62 9.5 12 9.5C13.38 9.5 14.5 10.62 14.5 12M6 12L6.01 12M18 12L18.01 12',
  stroke: 1.5,
};
export const iconBarChart: IconDef = {
  name: 'bar-chart',
  d: 'M4 20L20 20M7 16L7 11M12 16L12 6M17 16L17 13',
  stroke: 1.5,
};
export const iconBarcode: IconDef = {
  name: 'barcode',
  d: 'M3 5L3 19M7 5L7 19M10 5L10 19M14 5L14 19M17 5L17 19M21 5L21 19',
  stroke: 1.5,
};
export const iconBattery: IconDef = {
  name: 'battery',
  d: 'M4 7L17 7C18.1 7 19 7.9 19 9L19 15C19 16.1 18.1 17 17 17L4 17C2.9 17 2 16.1 2 15L2 9C2 7.9 2.9 7 4 7M22 11L22 13M6 10L6 14M10 10L10 14',
  stroke: 1.5,
};
export const iconBell: IconDef = {
  name: 'bell',
  d: 'M6.5 16.5L6.5 11C6.5 7.96 8.96 5.5 12 5.5C15.04 5.5 17.5 7.96 17.5 11L17.5 16.5L19 18L5 18L6.5 16.5M10 20.5C10.45 21.1 11.18 21.5 12 21.5C12.82 21.5 13.55 21.1 14 20.5M12 3L12 5.5',
  stroke: 1.5,
};
export const iconBellOff: IconDef = {
  name: 'bell-off',
  d: 'M8.7 3.7C9.59 3.11 10.62 2.77 11.68 2.72C12.75 2.66 13.81 2.89 14.76 3.38C15.7 3.87 16.5 4.6 17.07 5.5C17.64 6.4 17.96 7.43 18 8.5C18 11.3 18.6 13.3 19.4 14.7M17 17L3 17C3 17 6 15 6 8.5C6 7.9 6.1 7.3 6.3 6.7M10.3 21C10.46 21.32 10.7 21.58 11 21.77C11.3 21.95 11.65 22.05 12 22.05C12.35 22.05 12.7 21.95 13 21.77C13.3 21.58 13.54 21.32 13.7 21M3 3L21 21',
  stroke: 1.5,
};
export const iconBike: IconDef = {
  name: 'bike',
  d: 'M9 17.5C9 19.43 7.43 21 5.5 21C3.57 21 2 19.43 2 17.5C2 15.57 3.57 14 5.5 14C7.43 14 9 15.57 9 17.5M22 17.5C22 19.43 20.43 21 18.5 21C16.57 21 15 19.43 15 17.5C15 15.57 16.57 14 18.5 14C20.43 14 22 15.57 22 17.5M15 6C15.27 6 15.52 5.89 15.71 5.71C15.89 5.52 16 5.27 16 5C16 4.73 15.89 4.48 15.71 4.29C15.52 4.11 15.27 4 15 4C14.73 4 14.48 4.11 14.29 4.29C14.11 4.48 14 4.73 14 5C14 5.27 14.11 5.52 14.29 5.71C14.48 5.89 14.73 6 15 6M12 17.5L12 14L9 11L13 8L15 11L17 11',
  stroke: 1.5,
};
export const iconBold: IconDef = {
  name: 'bold',
  d: 'M5 4L13 4C14.06 4 15.08 4.42 15.83 5.17C16.58 5.92 17 6.94 17 8C17 9.06 16.58 10.08 15.83 10.83C15.08 11.58 14.06 12 13 12L5 12L5 4M5 12L14 12C15.06 12 16.08 12.42 16.83 13.17C17.58 13.92 18 14.94 18 16C18 17.06 17.58 18.08 16.83 18.83C16.08 19.58 15.06 20 14 20L5 20L5 12',
  stroke: 1.5,
};
export const iconBookOpen: IconDef = {
  name: 'book-open',
  d: 'M12 7v13M12 7c-2-2-5-2.5-9-2v13c4-.5 7 0 9 2c2-2 5-2.5 9-2V5c-4-.5-7 0-9 2z',
  stroke: 1.5,
};
export const iconBookmark: IconDef = {
  name: 'bookmark',
  d: 'M6 4.5C6 3.7 6.7 3 7.5 3L16.5 3C17.3 3 18 3.7 18 4.5L18 21L12 16.5L6 21L6 4.5',
  stroke: 1.5,
};
export const iconBraces: IconDef = {
  name: 'braces',
  d: 'M8 4H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1',
  stroke: 1.5,
};
export const iconBriefcase: IconDef = {
  name: 'briefcase',
  d: 'M4.5 9C4.5 8.17 5.17 7.5 6 7.5L18 7.5C18.83 7.5 19.5 8.17 19.5 9L19.5 17.5C19.5 18.33 18.83 19 18 19L6 19C5.17 19 4.5 18.33 4.5 17.5L4.5 9M9 7.5L9 6C9 5.17 9.67 4.5 10.5 4.5L13.5 4.5C14.33 4.5 15 5.17 15 6L15 7.5M4.5 12.5L19.5 12.5',
  stroke: 1.5,
};
export const iconBug: IconDef = {
  name: 'bug',
  d: 'M8 11a4 4 0 0 1 8 0v4a4 4 0 0 1-8 0zM9.5 7.5a2.5 2.5 0 0 1 5 0M12 11v8M4 13h4M16 13h4M5 8l3 2M19 8l-3 2M5 19l3-2M19 19l-3-2',
  stroke: 1.5,
};
export const iconBuilding: IconDef = {
  name: 'building',
  d: 'M4.5 21L4.5 4.5C4.5 3.7 5.2 3 6 3L14 3C14.8 3 15.5 3.7 15.5 4.5L15.5 21M15.5 9L18 9C18.8 9 19.5 9.7 19.5 10.5L19.5 21M3 21L21 21M8 7L8 7.01M12 7L12 7.01M8 11L8 11.01M12 11L12 11.01M8 15L8 15.01M12 15L12 15.01',
  stroke: 1.5,
};
export const iconCalendar: IconDef = {
  name: 'calendar',
  d: 'M7.5 5.5L16.5 5.5C18.43 5.5 20 7.07 20 9L20 16.5C20 18.43 18.43 20 16.5 20L7.5 20C5.57 20 4 18.43 4 16.5L4 9C4 7.07 5.57 5.5 7.5 5.5M4 10L20 10M8.5 3.5L8.5 6.5M15.5 3.5L15.5 6.5',
  stroke: 1.5,
};
export const iconCalendarCheck: IconDef = {
  name: 'calendar-check',
  d: 'M5 4L19 4C20.1 4 21 4.9 21 6L21 20C21 21.1 20.1 22 19 22L5 22C3.9 22 3 21.1 3 20L3 6C3 4.9 3.9 4 5 4M16 2L16 6M8 2L8 6M3 10L21 10M9 16L11 18L15 14',
  stroke: 1.5,
};
export const iconCamera: IconDef = {
  name: 'camera',
  d: 'M6 7L18 7C19.66 7 21 8.34 21 10L21 17C21 18.66 19.66 20 18 20L6 20C4.34 20 3 18.66 3 17L3 10C3 8.34 4.34 7 6 7M8 7L9.5 4.5L14.5 4.5L16 7M12 10C13.93 10 15.5 11.57 15.5 13.5C15.5 15.43 13.93 17 12 17C10.07 17 8.5 15.43 8.5 13.5C8.5 11.57 10.07 10 12 10',
  stroke: 1.5,
};
export const iconCar: IconDef = {
  name: 'car',
  d: 'M5 17L3 17L3 12L5 7L19 7L21 12L21 17L19 17M3 12L21 12M9.5 17C9.5 18.1 8.6 19 7.5 19C6.4 19 5.5 18.1 5.5 17C5.5 15.9 6.4 15 7.5 15C8.6 15 9.5 15.9 9.5 17M18.5 17C18.5 18.1 17.6 19 16.5 19C15.4 19 14.5 18.1 14.5 17C14.5 15.9 15.4 15 16.5 15C17.6 15 18.5 15.9 18.5 17M9.5 17L14.5 17',
  stroke: 1.5,
};
export const iconCarrot: IconDef = {
  name: 'carrot',
  d: 'M4 21.7C4 21.7 12.7 19 15.7 16C18.2 13.5 18.2 10.5 16.2 8.5C14.2 6.5 11.2 6.5 8.7 9C5.7 12 3 20.7 3 20.7L4 21.7M10.3 14.6L8.7 13M13.3 11.6L11.7 10M17.7 7C18.7 5.5 20.2 4 22.7 4C21.7 6 21.7 7.5 19.7 9M16.7 6C16.7 4 17.2 3 18.7 2',
  stroke: 1.5,
};
export const iconCart: IconDef = {
  name: 'cart',
  d: 'M3.5 3.5L6 3.5L8.5 15L19.5 15L21.5 7L7 7M10 18C10.83 18 11.5 18.67 11.5 19.5C11.5 20.33 10.83 21 10 21C9.17 21 8.5 20.33 8.5 19.5C8.5 18.67 9.17 18 10 18M18 18C18.83 18 19.5 18.67 19.5 19.5C19.5 20.33 18.83 21 18 21C17.17 21 16.5 20.33 16.5 19.5C16.5 18.67 17.17 18 18 18',
  stroke: 1.5,
};
export const iconCheck: IconDef = { name: 'check', d: 'M6.5 12.5L10 16L17.5 8', stroke: 1.5 };
export const iconCheckCircle: IconDef = {
  name: 'check-circle',
  d: 'M20.5 12C20.5 16.69 16.69 20.5 12 20.5C7.31 20.5 3.5 16.69 3.5 12C3.5 7.31 7.31 3.5 12 3.5C16.69 3.5 20.5 7.31 20.5 12M8.5 12.25L10.75 14.5L15.5 9.5',
  stroke: 1.5,
};
export const iconChevronDown: IconDef = {
  name: 'chevron-down',
  d: 'M7 10L12 15L17 10',
  stroke: 1.5,
};
export const iconChevronLeft: IconDef = {
  name: 'chevron-left',
  d: 'M15.5 6L9.5 12L15.5 18',
  stroke: 1.5,
};
export const iconChevronRight: IconDef = {
  name: 'chevron-right',
  d: 'M8.5 6L14.5 12L8.5 18',
  stroke: 1.5,
};
export const iconChevronUp: IconDef = {
  name: 'chevron-up',
  d: 'M7 14.5L12 9.5L17 14.5',
  stroke: 1.5,
};
export const iconChevronsDown: IconDef = {
  name: 'chevrons-down',
  d: 'M7 6L12 11L17 6M7 13L12 18L17 13',
  stroke: 1.5,
};
export const iconChevronsLeft: IconDef = {
  name: 'chevrons-left',
  d: 'M11.5 7L6.5 12L11.5 17M17.5 7L12.5 12L17.5 17',
  stroke: 1.5,
};
export const iconChevronsRight: IconDef = {
  name: 'chevrons-right',
  d: 'M6.5 7L11.5 12L6.5 17M12.5 7L17.5 12L12.5 17',
  stroke: 1.5,
};
export const iconChevronsUp: IconDef = {
  name: 'chevrons-up',
  d: 'M7 11L12 6L17 11M7 18L12 13L17 18',
  stroke: 1.5,
};
export const iconClipboard: IconDef = {
  name: 'clipboard',
  d: 'M16 4L18 4C18.53 4 19.04 4.21 19.41 4.59C19.79 4.96 20 5.47 20 6L20 20C20 20.53 19.79 21.04 19.41 21.41C19.04 21.79 18.53 22 18 22L6 22C5.47 22 4.96 21.79 4.59 21.41C4.21 21.04 4 20.53 4 20L4 6C4 5.47 4.21 4.96 4.59 4.59C4.96 4.21 5.47 4 6 4L8 4M9 2L15 2C15.55 2 16 2.45 16 3L16 5C16 5.55 15.55 6 15 6L9 6C8.45 6 8 5.55 8 5L8 3C8 2.45 8.45 2 9 2',
  stroke: 1.5,
};
export const iconClock: IconDef = {
  name: 'clock',
  d: 'M12 3C16.97 3 21 7.03 21 12C21 16.97 16.97 21 12 21C7.03 21 3 16.97 3 12C3 7.03 7.03 3 12 3M12 7L12 12L15.5 14',
  stroke: 1.5,
};
export const iconClose: IconDef = {
  name: 'close',
  d: 'M8.5 8.5L12 12L15.5 15.5M15.5 8.5L12 12L8.5 15.5',
  stroke: 1.5,
};
export const iconCloseCircle: IconDef = {
  name: 'close-circle',
  d: 'M12 3C16.97 3 21 7.03 21 12C21 16.97 16.97 21 12 21C7.03 21 3 16.97 3 12C3 7.03 7.03 3 12 3M9 9L15 15M15 9L9 15',
  stroke: 1.5,
};
export const iconCloud: IconDef = {
  name: 'cloud',
  d: 'M6 18.5C3.5 18.5 1.5 16.5 1.5 14C1.5 11.7 3.2 9.8 5.4 9.5C6.2 6.6 8.8 4.5 11.9 4.5C15.6 4.5 18.6 7.4 18.8 11C20.4 11.7 21.5 13.3 21.5 15C21.5 17 19.9 18.5 17.9 18.5L6 18.5',
  stroke: 1.5,
};
export const iconCloudRain: IconDef = {
  name: 'cloud-rain',
  d: 'M17.68 16L7.18 16C6.45 16.02 5.72 15.87 5.05 15.57C4.38 15.27 3.78 14.83 3.3 14.28C2.82 13.72 2.47 13.07 2.27 12.36C2.07 11.65 2.03 10.91 2.15 10.19C2.27 9.46 2.54 8.77 2.96 8.17C3.38 7.56 3.92 7.06 4.55 6.69C5.19 6.32 5.89 6.09 6.62 6.02C7.36 5.95 8.09 6.05 8.78 6.3C9.38 5.01 10.42 3.98 11.72 3.39C13.01 2.79 14.47 2.68 15.84 3.06C17.21 3.45 18.4 4.3 19.19 5.48C19.99 6.66 20.34 8.09 20.18 9.5C20.96 9.89 21.56 10.56 21.87 11.37C22.18 12.17 22.18 13.07 21.87 13.88C21.56 14.69 20.96 15.35 20.18 15.75C19.41 16.14 18.52 16.23 17.68 16M8.18 19L8.18 21M12.18 19L12.18 21M16.18 19L16.18 21',
  stroke: 1.5,
};
export const iconCloudUpload: IconDef = {
  name: 'cloud-upload',
  d: 'M8 18H7a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9H16M12 12v8M9 15l3-3 3 3',
  stroke: 1.5,
};
export const iconCode: IconDef = {
  name: 'code',
  d: 'M8.5 8L4.5 12L8.5 16M15.5 8L19.5 12L15.5 16M13.5 5.5L10.5 18.5',
  stroke: 1.5,
};
export const iconCoffee: IconDef = {
  name: 'coffee',
  d: 'M5 9.5L16 9.5L16 14C16 16.49 13.99 18.5 11.5 18.5L9.5 18.5C7.01 18.5 5 16.49 5 14L5 9.5M16 10.5L17.5 10.5C18.6 10.5 19.5 11.4 19.5 12.5C19.5 13.6 18.6 14.5 17.5 14.5L16 14.5M8 4.5L8 6.5M11 4.5L11 6.5M4.5 20.5L16.5 20.5',
  stroke: 1.5,
};
export const iconCoins: IconDef = {
  name: 'coins',
  d: 'M14.61 9C14.61 12.31 11.92 15 8.61 15C5.29 15 2.61 12.31 2.61 9C2.61 5.69 5.29 3 8.61 3C11.92 3 14.61 5.69 14.61 9M15.31 9.4C16.47 9.46 17.58 9.85 18.52 10.54C19.46 11.22 20.18 12.16 20.6 13.24C21.02 14.32 21.11 15.5 20.87 16.64C20.63 17.77 20.06 18.81 19.24 19.63C18.42 20.46 17.38 21.02 16.25 21.26C15.11 21.5 13.93 21.41 12.85 20.99C11.76 20.58 10.82 19.85 10.14 18.92C9.46 17.98 9.07 16.86 9.01 15.7',
  stroke: 1.5,
};
export const iconColumns: IconDef = {
  name: 'columns',
  d: 'M6 4.5L18 4.5C18.83 4.5 19.5 5.17 19.5 6L19.5 18C19.5 18.83 18.83 19.5 18 19.5L6 19.5C5.17 19.5 4.5 18.83 4.5 18L4.5 6C4.5 5.17 5.17 4.5 6 4.5M9.5 4.5L9.5 19.5M14.5 4.5L14.5 19.5',
  stroke: 1.5,
};
export const iconCommand: IconDef = {
  name: 'command',
  d: 'M9 6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3z',
  stroke: 1.5,
};
export const iconCompass: IconDef = {
  name: 'compass',
  d: 'M22 12C22 17.52 17.52 22 12 22C6.48 22 2 17.52 2 12C2 6.48 6.48 2 12 2C17.52 2 22 6.48 22 12M16.2 7.8L14.1 14.1L7.8 16.2L9.9 9.9L16.2 7.8',
  stroke: 1.5,
};
export const iconContact: IconDef = {
  name: 'contact',
  d: 'M5 5L19 5C20.1 5 21 5.9 21 7L21 17C21 18.1 20.1 19 19 19L5 19C3.9 19 3 18.1 3 17L3 7C3 5.9 3.9 5 5 5M11 11C11 12.1 10.1 13 9 13C7.9 13 7 12.1 7 11C7 9.9 7.9 9 9 9C10.1 9 11 9.9 11 11M5.5 16.5C5.5 15.57 5.87 14.68 6.53 14.03C7.18 13.37 8.07 13 9 13C9.93 13 10.82 13.37 11.47 14.03C12.13 14.68 12.5 15.57 12.5 16.5M15 10L18 10M15 14L18 14',
  stroke: 1.5,
};
export const iconCopy: IconDef = {
  name: 'copy',
  d: 'M9 9.5C9 8.67 9.67 8 10.5 8L17.5 8C18.33 8 19 8.67 19 9.5L19 17.5C19 18.33 18.33 19 17.5 19L10.5 19C9.67 19 9 18.33 9 17.5L9 9.5M15 8L15 6.5C15 5.67 14.33 5 13.5 5L6.5 5C5.67 5 5 5.67 5 6.5L5 14.5C5 15.33 5.67 16 6.5 16L9 16',
  stroke: 1.5,
};
export const iconCpu: IconDef = {
  name: 'cpu',
  d: 'M9 7h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
  stroke: 1.5,
};
export const iconCreditCard: IconDef = {
  name: 'credit-card',
  d: 'M5.5 5L18.5 5C20.16 5 21.5 6.34 21.5 8L21.5 16C21.5 17.66 20.16 19 18.5 19L5.5 19C3.84 19 2.5 17.66 2.5 16L2.5 8C2.5 6.34 3.84 5 5.5 5M2.5 10L21.5 10M6.5 15L10 15',
  stroke: 1.5,
};
export const iconCrop: IconDef = {
  name: 'crop',
  d: 'M6 2L6 16C6 16.53 6.21 17.04 6.59 17.41C6.96 17.79 7.47 18 8 18L22 18M18 22L18 8C18 7.47 17.79 6.96 17.41 6.59C17.04 6.21 16.53 6 16 6L2 6',
  stroke: 1.5,
};
export const iconDatabase: IconDef = {
  name: 'database',
  d: 'M20 5C20 6.66 16.42 8 12 8C7.58 8 4 6.66 4 5C4 3.34 7.58 2 12 2C16.42 2 20 3.34 20 5M4 5L4 19C4 20.7 7.6 22 12 22C16.4 22 20 20.7 20 19L20 5M4 12C4 13.7 7.6 15 12 15C16.4 15 20 13.7 20 12',
  stroke: 1.5,
};
export const iconDownload: IconDef = {
  name: 'download',
  d: 'M12 4L12 15M7 10.5L12 15L17 10.5M5 19.5L19 19.5',
  stroke: 1.5,
};
export const iconDroplet: IconDef = {
  name: 'droplet',
  d: 'M11.9 2.7L17.6 8.3C18.72 9.42 19.48 10.84 19.79 12.4C20.11 13.95 19.95 15.56 19.34 17.02C18.74 18.48 17.71 19.73 16.4 20.61C15.08 21.49 13.53 21.96 11.95 21.96C10.37 21.96 8.82 21.49 7.5 20.61C6.19 19.73 5.16 18.48 4.56 17.02C3.95 15.56 3.79 13.95 4.11 12.4C4.42 10.84 5.18 9.42 6.3 8.3L11.9 2.7',
  stroke: 1.5,
};
export const iconDumbbell: IconDef = {
  name: 'dumbbell',
  d: 'M6 7L6 12L6 17M18 7L18 12L18 17M3 9.5L3 14.5M21 9.5L21 14.5M6 12L18 12',
  stroke: 1.5,
};
export const iconEdit: IconDef = {
  name: 'edit',
  d: 'M13.88 6.5L17.88 10.5M4.88 19.5L5.88 15L15.38 5.5C16.21 4.67 17.55 4.67 18.38 5.5L18.88 6C19.71 6.83 19.71 8.17 18.88 9L9.38 18.5L4.88 19.5',
  stroke: 1.5,
};
export const iconExternalLink: IconDef = {
  name: 'external-link',
  d: 'M14 4L20 4L20 10M20 4L11 13M18 14L18 18C18 19.1 17.1 20 16 20L6 20C4.9 20 4 19.1 4 18L4 8C4 6.9 4.9 6 6 6L10 6',
  stroke: 1.5,
};
export const iconEye: IconDef = {
  name: 'eye',
  d: 'M2.75 12C4.65 8 8.05 5.75 12 5.75C15.95 5.75 19.35 8 21.25 12C19.35 16 15.95 18.25 12 18.25C8.05 18.25 4.65 16 2.75 12M14.75 12C14.75 13.52 13.52 14.75 12 14.75C10.48 14.75 9.25 13.52 9.25 12C9.25 10.48 10.48 9.25 12 9.25C13.52 9.25 14.75 10.48 14.75 12',
  stroke: 1.5,
};
export const iconEyeOff: IconDef = {
  name: 'eye-off',
  d: 'M2.5 12C4.8 7.6 8.2 5.5 12 5.5C15.8 5.5 19.2 7.6 21.5 12C19.2 16.4 15.8 18.5 12 18.5C8.2 18.5 4.8 16.4 2.5 12M12 9C13.66 9 15 10.34 15 12C15 13.66 13.66 15 12 15C10.34 15 9 13.66 9 12C9 10.34 10.34 9 12 9M4 4L20 20',
  stroke: 1.5,
};
export const iconFile: IconDef = {
  name: 'file',
  d: 'M14 3L6.5 3C5.4 3 4.5 3.9 4.5 5L4.5 19C4.5 20.1 5.4 21 6.5 21L17.5 21C18.6 21 19.5 20.1 19.5 19L19.5 8.5L14 3L14 8.5L19.5 8.5',
  stroke: 1.5,
};
export const iconFileCode: IconDef = {
  name: 'file-code',
  d: 'M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M10 12l-2 2 2 2M14 12l2 2-2 2',
  stroke: 1.5,
};
export const iconFilePlus: IconDef = {
  name: 'file-plus',
  d: 'M14 2L6 2C5.47 2 4.96 2.21 4.59 2.59C4.21 2.96 4 3.47 4 4L4 20C4 20.53 4.21 21.04 4.59 21.41C4.96 21.79 5.47 22 6 22L18 22C18.53 22 19.04 21.79 19.41 21.41C19.79 21.04 20 20.53 20 20L20 8L14 2L14 8L20 8M12 18L12 15L12 12M9 15L12 15L15 15',
  stroke: 1.5,
};
export const iconFileText: IconDef = {
  name: 'file-text',
  d: 'M14 3L6.5 3C5.4 3 4.5 3.9 4.5 5L4.5 19C4.5 20.1 5.4 21 6.5 21L17.5 21C18.6 21 19.5 20.1 19.5 19L19.5 8.5L14 3L14 8.5L19.5 8.5M8.5 13L15.5 13M8.5 17L13 17',
  stroke: 1.5,
};
export const iconFilm: IconDef = {
  name: 'film',
  d: 'M5 3L19 3C20.1 3 21 3.9 21 5L21 19C21 20.1 20.1 21 19 21L5 21C3.9 21 3 20.1 3 19L3 5C3 3.9 3.9 3 5 3M7 3L7 8L7 12L7 16L7 21M17 3L17 8L17 12L17 16L17 21M3 8L7 8M3 16L7 16M17 8L21 8M17 16L21 16M3 12L7 12L17 12L21 12',
  stroke: 1.5,
};
export const iconFilter: IconDef = {
  name: 'filter',
  d: 'M4 7L20 7M7 12L17 12M10 17L14 17',
  stroke: 1.5,
};
export const iconFlag: IconDef = {
  name: 'flag',
  d: 'M5 21L5 4C8 2.5 10 5.5 13 4.5C15 3.8 17 3.5 19 4.5L19 13.5C17 12.5 15 12.8 13 13.5C10 14.5 8 11.5 5 13',
  stroke: 1.5,
};
export const iconFlame: IconDef = {
  name: 'flame',
  d: 'M8.5 14.5C9.16 14.5 9.8 14.24 10.27 13.77C10.74 13.3 11 12.66 11 12C11 10.6 10.5 10 10 9C8.9 6.9 9.8 4.9 12 3C12.5 5.5 14 7.9 16 9.5C18 11.1 19 13 19 15C19 15.92 18.82 16.83 18.47 17.68C18.12 18.53 17.6 19.3 16.95 19.95C16.3 20.6 15.53 21.12 14.68 21.47C13.83 21.82 12.92 22 12 22C11.08 22 10.17 21.82 9.32 21.47C8.47 21.12 7.7 20.6 7.05 19.95C6.4 19.3 5.88 18.53 5.53 17.68C5.18 16.83 5 15.92 5 15C5 13.8 5.4 12.7 6 11.7C6.4 13.3 7.6 14.5 9.5 14.5L8.5 14.5',
  stroke: 1.5,
};
export const iconFolder: IconDef = {
  name: 'folder',
  d: 'M3 6C3 4.9 3.9 4 5 4L9.5 4L11.5 6.5L19 6.5C20.1 6.5 21 7.4 21 8.5L21 18C21 19.1 20.1 20 19 20L5 20C3.9 20 3 19.1 3 18L3 6',
  stroke: 1.5,
};
export const iconFolderOpen: IconDef = {
  name: 'folder-open',
  d: 'M6.04 14L7.54 11.1C7.7 10.78 7.94 10.51 8.24 10.32C8.54 10.13 8.88 10.02 9.24 10L19.04 10L20.04 10C20.34 10.01 20.64 10.08 20.9 10.22C21.17 10.35 21.41 10.55 21.59 10.79C21.78 11.03 21.9 11.31 21.96 11.61C22.02 11.9 22.01 12.21 21.94 12.5L20.44 18.5C20.33 18.92 20.08 19.3 19.74 19.57C19.4 19.84 18.97 19.99 18.54 20L4.04 20C3.51 20 3 19.79 2.62 19.41C2.25 19.04 2.04 18.53 2.04 18L2.04 5C2.04 4.47 2.25 3.96 2.62 3.59C3 3.21 3.51 3 4.04 3L8.04 3L10.04 6L17.04 6C17.57 6 18.08 6.21 18.45 6.59C18.83 6.96 19.04 7.47 19.04 8L19.04 10',
  stroke: 1.5,
};
export const iconFolderPlus: IconDef = {
  name: 'folder-plus',
  d: 'M22 19C22 19.53 21.79 20.04 21.41 20.41C21.04 20.79 20.53 21 20 21L4 21C3.47 21 2.96 20.79 2.59 20.41C2.21 20.04 2 19.53 2 19L2 5C2 4.47 2.21 3.96 2.59 3.59C2.96 3.21 3.47 3 4 3L9 3L11 6L20 6C20.53 6 21.04 6.21 21.41 6.59C21.79 6.96 22 7.47 22 8L22 19M12 11L12 14L12 17M9 14L12 14L15 14',
  stroke: 1.5,
};
export const iconFruit: IconDef = {
  name: 'fruit',
  d: 'M12.22 7C10.22 5.5 6.22 5.5 4.72 8.5C3.22 11.5 4.22 17 7.22 20C8.72 21.5 10.22 21.5 12.22 20.5C14.22 21.5 15.72 21.5 17.22 20C20.22 17 20.72 11.5 19.72 8.5C18.72 5.5 14.22 5.5 12.22 7C12.22 5 13.22 3 15.22 2',
  stroke: 1.5,
};
export const iconGift: IconDef = {
  name: 'gift',
  d: 'M4.5 8L19.5 8C20.05 8 20.5 8.45 20.5 9L20.5 11C20.5 11.55 20.05 12 19.5 12L4.5 12C3.95 12 3.5 11.55 3.5 11L3.5 9C3.5 8.45 3.95 8 4.5 8M5 12L5 19C5 19.6 5.4 20 6 20L18 20C18.6 20 19 19.6 19 19L19 12M12 8L12 20M12 8C10.5 5 7.5 4.5 7.5 6.5C7.5 7.7 9 8 12 8C15 8 16.5 7.7 16.5 6.5C16.5 4.5 13.5 5 12 8',
  stroke: 1.5,
};
export const iconGitBranch: IconDef = {
  name: 'git-branch',
  d: 'M6 8v8M18 8c0 5-12 4-12 8M4 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M4 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  stroke: 1.5,
};
export const iconGitCommit: IconDef = {
  name: 'git-commit',
  d: 'M9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0M3 12h6M15 12h6',
  stroke: 1.5,
};
export const iconGitMerge: IconDef = {
  name: 'git-merge',
  d: 'M6 8v8M6 8c0 3 3 4 10 4M4 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M4 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 12a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  stroke: 1.5,
};
export const iconGitPullRequest: IconDef = {
  name: 'git-pull-request',
  d: 'M6 8v8M18 16V9a3 3 0 0 0-3-3h-4M13 4l-2 2 2 2M4 6a2 2 0 1 0 4 0a2 2 0 1 0-4 0M4 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0',
  stroke: 1.5,
};
export const iconGithub: IconDef = {
  name: 'github',
  d: 'M12 1.545c-6.055 0-10.957 4.877-10.957 10.883 0 4.41 2.643 8.205 6.447 9.912.398.179.787.108 1.091-.12a1.38 1.38 0 0 0 .532-1.107v-.57l-1.357-.184-.03-.005c-.748-.146-1.253-.409-1.623-.788-.311-.319-.501-.701-.662-1.025l-.056-.113a12 12 0 0 0-.487-.91c-.135-.214-.24-.324-.344-.393-.264-.175-.518-.472-.518-.843a.72.72 0 0 1 .26-.56.84.84 0 0 1 .546-.182c.222 0 .431.068.605.146.178.08.355.186.52.296.402.268.798.585 1.133.976.349.406.596.664.968.717.306.044.618.045.861.034q.015-.088.04-.183c.029-.114.069-.243.126-.377a8 8 0 0 1-.877-.256c-.654-.232-1.383-.593-1.873-1.14-.538-.602-.871-1.139-1.057-1.767-.181-.612-.211-1.275-.211-2.091 0-1.250.541-2.303.947-2.862a8.7 8.7 0 0 1-.335-1.501 3.5 3.5 0 0 1 .001-.968c.05-.293.175-.653.504-.87.317-.211.689-.202.979-.148.301.057.614.182.902.325.469.232.935.542 1.284.805.602-.177 1.667-.405 2.630-.426h.022c.964.021 1.981.249 2.568.425.35-.262.815-.573 1.283-.804.288-.143.6-.268.902-.325.29-.054.662-.063.98.147.328.218.454.578.503.871.051.305.039.646 0 .968a8.7 8.7 0 0 1-.334 1.501c.406.56.947 1.613.947 2.862 0 .816-.03 1.479-.21 2.09-.187.63-.52 1.166-1.058 1.768-.49.547-1.219.908-1.873 1.14a9 9 0 0 1-1.062.297c.123.372.167.673.167.846v3.09c0 .47.219.871.53 1.105.302.229.69.3 1.088.126 3.84-1.692 6.514-5.497 6.514-9.93 0-6.005-4.9-10.882-10.956-10.882M9.476 18.71c-.26.037-.001 0-.001 0h-.003l-.008.002-.029.004-.1.011a7 7 0 0 1-.346.026 6 6 0 0 1-1.067-.043c-.791-.112-1.272-.672-1.583-1.036l-.03-.034a4 4 0 0 0-.327-.333q.154.287.325.63l.01.02.051.104c.175.348.29.58.481.774.186.19.476.374 1.062.49l1.794.243a.52.52 0 0 1 .452.518v1.027c0 .8-.375 1.513-.95 1.945a2.09 2.09 0 0 1-2.143.236C2.902 21.427 0 17.27 0 12.428 0 5.836 5.377.5 12 .5s12 5.336 12 11.928c0 4.867-2.939 9.035-7.137 10.886a2.09 2.090 0 0 1-2.137-.247 2.43 2.43 0 0 1-.946-1.942v-3.09c0-.07-.049-.474-.322-1.017a.524.524 0 0 1 .408-.755 7.2 7.2 0 0 0 1.504-.356c.594-.21 1.127-.498 1.444-.852.471-.526.706-.93.835-1.367.134-.453.168-.98.168-1.793 0-1.141-.6-2.1-.876-2.409a.52.52 0 0 1-.104-.523 8 8 0 0 0 .375-1.554c.032-.275.034-.505.006-.671a.5.5 0 0 0-.054-.173.5.5 0 0 0-.207.009c-.17.032-.387.112-.633.234-.49.242-1 .6-1.316.856a.52.52 0 0 1-.505.085A9.3 9.3 0 0 0 12 7.296c-1.007.024-2.169.31-2.566.453a.52.52 0 0 1-.505-.085 8 8 0 0 0-1.316-.856 2.6 2.6 0 0 0-.634-.234.5.5 0 0 0-.206-.009.5.5 0 0 0-.054.173c-.028.166-.026.396.006.671A8 8 0 0 0 7.1 8.963c.063.18.024.38-.104.523-.276.309-.876 1.268-.876 2.409 0 .812.034 1.34.168 1.793.13.437.364.84.834 1.367.318.354.85.642 1.445.852a7.2 7.2 0 0 0 1.503.356.522.522 0 0 1 .246.945c-.165.118-.274.33-.335.575a2 2 0 0 0-.056.385v.019a.52.52 0 0 1-.449.523',
  fill: true,
};
export const iconGlass: IconDef = {
  name: 'glass',
  d: 'M5 3L19 3L17.4 19.2C17.35 19.7 17.12 20.15 16.75 20.49C16.38 20.82 15.9 21 15.4 21L8.6 21C8.1 21 7.62 20.82 7.25 20.49C6.88 20.15 6.65 19.7 6.6 19.2L5 3M5.6 9L18.4 9',
  stroke: 1.5,
};
export const iconGlobe: IconDef = {
  name: 'globe',
  d: 'M12 20.5C16.69 20.5 20.5 16.69 20.5 12C20.5 7.31 16.69 3.5 12 3.5C7.31 3.5 3.5 7.31 3.5 12C3.5 16.69 7.31 20.5 12 20.5M3.5 12L20.5 12M12 3.5C14.2 5.8 15.3 8.8 15.3 12C15.3 15.2 14.2 18.2 12 20.5C9.8 18.2 8.7 15.2 8.7 12C8.7 8.8 9.8 5.8 12 3.5',
  stroke: 1.5,
};
export const iconGraduationCap: IconDef = {
  name: 'graduation-cap',
  d: 'M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5M22 9v6',
  stroke: 1.5,
};
export const iconGrid: IconDef = {
  name: 'grid',
  d: 'M6.25 4.5L8.75 4.5C9.72 4.5 10.5 5.28 10.5 6.25L10.5 8.75C10.5 9.72 9.72 10.5 8.75 10.5L6.25 10.5C5.28 10.5 4.5 9.72 4.5 8.75L4.5 6.25C4.5 5.28 5.28 4.5 6.25 4.5M15.25 4.5L17.75 4.5C18.72 4.5 19.5 5.28 19.5 6.25L19.5 8.75C19.5 9.72 18.72 10.5 17.75 10.5L15.25 10.5C14.28 10.5 13.5 9.72 13.5 8.75L13.5 6.25C13.5 5.28 14.28 4.5 15.25 4.5M6.25 13.5L8.75 13.5C9.72 13.5 10.5 14.28 10.5 15.25L10.5 17.75C10.5 18.72 9.72 19.5 8.75 19.5L6.25 19.5C5.28 19.5 4.5 18.72 4.5 17.75L4.5 15.25C4.5 14.28 5.28 13.5 6.25 13.5M15.25 13.5L17.75 13.5C18.72 13.5 19.5 14.28 19.5 15.25L19.5 17.75C19.5 18.72 18.72 19.5 17.75 19.5L15.25 19.5C14.28 19.5 13.5 18.72 13.5 17.75L13.5 15.25C13.5 14.28 14.28 13.5 15.25 13.5',
  stroke: 1.5,
};
export const iconGrip: IconDef = {
  name: 'grip',
  d: 'M9 6.25L9 6.26M15 6.25L15 6.26M9 12L9 12.01M15 12L15 12.01M9 17.75L9 17.76M15 17.75L15 17.76',
  stroke: 2.5,
};
export const iconHash: IconDef = {
  name: 'hash',
  d: 'M9.5 3.5L7.5 20.5M16.5 3.5L14.5 20.5M4 9L20.5 9M3.5 15L20 15',
  stroke: 1.5,
};
export const iconHeadphones: IconDef = {
  name: 'headphones',
  d: 'M3 18L3 12C3 9.61 3.95 7.32 5.64 5.64C7.32 3.95 9.61 3 12 3C14.39 3 16.68 3.95 18.36 5.64C20.05 7.32 21 9.61 21 12L21 18M21 19C21 19.53 20.79 20.04 20.41 20.41C20.04 20.79 19.53 21 19 21L18 21C17.47 21 16.96 20.79 16.59 20.41C16.21 20.04 16 19.53 16 19L16 16C16 15.47 16.21 14.96 16.59 14.59C16.96 14.21 17.47 14 18 14L21 14L21 19M3 19C3 19.53 3.21 20.04 3.59 20.41C3.96 20.79 4.47 21 5 21L6 21C6.53 21 7.04 20.79 7.41 20.41C7.79 20.04 8 19.53 8 19L8 16C8 15.47 7.79 14.96 7.41 14.59C7.04 14.21 6.53 14 6 14L3 14L3 19',
  stroke: 1.5,
};
export const iconHeart: IconDef = {
  name: 'heart',
  d: 'M12 19.5C12 19.5 4.5 15 4.5 9.5C4.5 7.29 6.29 5.5 8.5 5.5C10 5.5 11.3 6.3 12 7.5C12.7 6.3 14 5.5 15.5 5.5C17.71 5.5 19.5 7.29 19.5 9.5C19.5 15 12 19.5 12 19.5',
  stroke: 1.5,
};
export const iconHeartPulse: IconDef = {
  name: 'heart-pulse',
  d: 'M19 14C20.5 12.5 22 10.8 22 8.5C22 7.04 21.42 5.64 20.39 4.61C19.36 3.58 17.96 3 16.5 3C14.7 3 13.5 3.5 12 5C10.5 3.5 9.3 3 7.5 3C6.04 3 4.64 3.58 3.61 4.61C2.58 5.64 2 7.04 2 8.5C2 10.8 3.5 12.5 5 14L12 21L19 14M3.2 12L9 12L10 10L12 14L13 12L20.8 12',
  stroke: 1.5,
};
export const iconHelp: IconDef = {
  name: 'help',
  d: 'M12 3C16.97 3 21 7.03 21 12C21 16.97 16.97 21 12 21C7.03 21 3 16.97 3 12C3 7.03 7.03 3 12 3M9.5 9.5C9.5 8 10.6 7 12 7C13.4 7 14.5 8 14.5 9.3C14.5 11.3 12 11.3 12 13.5M12 16.8L12 16.81',
  stroke: 1.5,
};
export const iconHome: IconDef = {
  name: 'home',
  d: 'M4 10.5L12 4L20 10.5M6 9L6 18.5C6 18.9 6.16 19.28 6.44 19.56C6.72 19.84 7.1 20 7.5 20L16.5 20C16.9 20 17.28 19.84 17.56 19.56C17.84 19.28 18 18.9 18 18.5L18 9M10 20L10 15L14 15L14 20',
  stroke: 1.5,
};
export const iconHourglass: IconDef = {
  name: 'hourglass',
  d: 'M6 2L18 2M6 22L18 22M7 2L7 6C7 7.33 7.53 8.6 8.46 9.54C9.4 10.47 10.67 11 12 11C13.33 11 14.6 10.47 15.54 9.54C16.47 8.6 17 7.33 17 6L17 2M7 22L7 18C7 16.67 7.53 15.4 8.46 14.46C9.4 13.53 10.67 13 12 13C13.33 13 14.6 13.53 15.54 14.46C16.47 15.4 17 16.67 17 18L17 22',
  stroke: 1.5,
};
export const iconImage: IconDef = {
  name: 'image',
  d: 'M6.5 5L17.5 5C19.16 5 20.5 6.34 20.5 8L20.5 16C20.5 17.66 19.16 19 17.5 19L6.5 19C4.84 19 3.5 17.66 3.5 16L3.5 8C3.5 6.34 4.84 5 6.5 5M10.75 10C10.75 10.97 9.97 11.75 9 11.75C8.03 11.75 7.25 10.97 7.25 10C7.25 9.03 8.03 8.25 9 8.25C9.97 8.25 10.75 9.03 10.75 10M20.5 15.5L16.25 11.25C15.97 10.98 15.59 10.82 15.2 10.82C14.81 10.82 14.43 10.98 14.15 11.25L6.5 19',
  stroke: 1.5,
};
export const iconInbox: IconDef = {
  name: 'inbox',
  d: 'M4.5 13L6.8 6.6C7 6 7.56 5.5 8.2 5.5L15.8 5.5C16.44 5.5 17 6 17.2 6.6L19.5 13L19.5 17C19.5 17.83 18.83 18.5 18 18.5L6 18.5C5.17 18.5 4.5 17.83 4.5 17L4.5 13L8.5 13L9.75 15L14.25 15L15.5 13L19.5 13',
  stroke: 1.5,
};
export const iconInfo: IconDef = {
  name: 'info',
  d: 'M20.5 12C20.5 16.69 16.69 20.5 12 20.5C7.31 20.5 3.5 16.69 3.5 12C3.5 7.31 7.31 3.5 12 3.5C16.69 3.5 20.5 7.31 20.5 12M12 11.25L12 15.75M12 8.1L12 8.11',
  stroke: 1.5,
};
export const iconItalic: IconDef = {
  name: 'italic',
  d: 'M19 4L15 4L10 4M14 20L9 20L5 20M15 4L9 20',
  stroke: 1.5,
};
export const iconKey: IconDef = {
  name: 'key',
  d: 'M8.5 11.5C10.71 11.5 12.5 13.29 12.5 15.5C12.5 17.71 10.71 19.5 8.5 19.5C6.29 19.5 4.5 17.71 4.5 15.5C4.5 13.29 6.29 11.5 8.5 11.5M11.3 12.7L20 4M17 7L19.5 9.5M15 9L17 11',
  stroke: 1.5,
};
export const iconKeyboard: IconDef = {
  name: 'keyboard',
  d: 'M4 5L20 5C21.1 5 22 5.9 22 7L22 17C22 18.1 21.1 19 20 19L4 19C2.9 19 2 18.1 2 17L2 7C2 5.9 2.9 5 4 5M6 9L6.01 9M10 9L10.01 9M14 9L14.01 9M18 9L18.01 9M6 13L6.01 13M18 13L18.01 13M10 13L14 13M7 16L17 16',
  stroke: 1.5,
};
export const iconLaptop: IconDef = {
  name: 'laptop',
  d: 'M6 4L18 4C19.1 4 20 4.9 20 6L20 13C20 14.1 19.1 15 18 15L6 15C4.9 15 4 14.1 4 13L4 6C4 4.9 4.9 4 6 4M2 20L22 20',
  stroke: 1.5,
};
export const iconLayers: IconDef = {
  name: 'layers',
  d: 'M12 3L21 8L12 13L3 8L12 3M3 12.5L12 17.5L21 12.5M3 16.5L12 21.5L21 16.5',
  stroke: 1.5,
};
export const iconLayout: IconDef = {
  name: 'layout',
  d: 'M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1zM4 9h16M10 9v11',
  stroke: 1.5,
};
export const iconLeaf: IconDef = {
  name: 'leaf',
  d: 'M12 20C10.24 20.01 8.55 19.35 7.25 18.17C5.96 16.98 5.16 15.35 5 13.6C4.85 11.85 5.37 10.11 6.44 8.72C7.51 7.33 9.07 6.4 10.8 6.1C16.5 5 18 4.5 20 2C21 4 22 6.2 22 10C22 15.5 17.2 20 12 20M3 21C3 18 4.9 15.6 8 15',
  stroke: 1.5,
};
export const iconLightbulb: IconDef = {
  name: 'lightbulb',
  d: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
  stroke: 1.5,
};
export const iconLink: IconDef = {
  name: 'link',
  d: 'M10 14L14 10M8.5 11.5L6.5 13.5C5.12 14.88 5.12 17.12 6.5 18.5C7.88 19.88 10.12 19.88 11.5 18.5L13.5 16.5M10.5 7.5L12.5 5.5C13.88 4.12 16.12 4.12 17.5 5.5C18.88 6.88 18.88 9.12 17.5 10.5L15.5 12.5',
  stroke: 1.5,
};
export const iconLinkedin: IconDef = {
  name: 'linkedin',
  d: 'M19.868 2.625H4.132c-0.832 0 -1.507 0.675 -1.507 1.507v15.736c0 0.832 0.675 1.507 1.507 1.507h15.736c0.832 0 1.507 -0.675 1.507 -1.507V4.132c0 -0.832 -0.675 -1.507 -1.507 -1.507m0 17.25q-15.743 -0.004 -15.743 -0.007 0.004 -15.743 0.007 -15.743 15.743 0.004 15.743 0.007 -0.004 15.743 -0.007 15.743M5.405 9.654h2.782v8.948H5.405zm1.392 -1.223c0.888 0 1.612 -0.722 1.612 -1.612a1.612 1.612 0 1 0 -3.225 0c-0.002 0.891 0.72 1.612 1.612 1.612m5.913 5.745c0 -1.167 0.223 -2.297 1.669 -2.297 1.425 0 1.446 1.334 1.446 2.372v4.352h2.78V13.695c0 -2.409 -0.52 -4.263 -3.335 -4.263 -1.352 0 -2.259 0.743 -2.632 1.446h-0.038v-1.223H9.93v8.948h2.78z',
  fill: true,
};
export const iconList: IconDef = {
  name: 'list',
  d: 'M5 7L19 7M5 12L19 12M5 17L19 17',
  stroke: 1.5,
};
export const iconLock: IconDef = {
  name: 'lock',
  d: 'M8.5 10.5L15.5 10.5C17.16 10.5 18.5 11.84 18.5 13.5L18.5 17.5C18.5 19.16 17.16 20.5 15.5 20.5L8.5 20.5C6.84 20.5 5.5 19.16 5.5 17.5L5.5 13.5C5.5 11.84 6.84 10.5 8.5 10.5L8.5 8C8.5 7.07 8.87 6.18 9.53 5.53C10.18 4.87 11.07 4.5 12 4.5C12.93 4.5 13.82 4.87 14.47 5.53C15.13 6.18 15.5 7.07 15.5 8L15.5 10.5',
  stroke: 1.5,
};
export const iconLogIn: IconDef = {
  name: 'log-in',
  d: 'M14 4L18 4C18.53 4 19.04 4.21 19.41 4.59C19.79 4.96 20 5.47 20 6L20 18C20 18.53 19.79 19.04 19.41 19.41C19.04 19.79 18.53 20 18 20L14 20M10 16L14 12L10 8M14 12L4 12',
  stroke: 1.5,
};
export const iconLogo: IconDef = {
  name: 'logo',
  d: 'M12 3C16.97 3 21 7.03 21 12C21 16.97 16.97 21 12 21C7.03 21 3 16.97 3 12C3 7.03 7.03 3 12 3M12 5.5C15.59 5.5 18.5 8.41 18.5 12C18.5 15.59 15.59 18.5 12 18.5C8.41 18.5 5.5 15.59 5.5 12C5.5 8.41 8.41 5.5 12 5.5L12 18.5M5.5 12L18.5 12M7.4 7.4L16.6 16.6M16.6 7.4L7.4 16.6',
  stroke: 1.5,
};
export const iconLogout: IconDef = {
  name: 'logout',
  d: 'M14 7.5L14 6C14 5.17 13.33 4.5 12.5 4.5L6 4.5C5.17 4.5 4.5 5.17 4.5 6L4.5 18C4.5 18.83 5.17 19.5 6 19.5L12.5 19.5C13.33 19.5 14 18.83 14 18L14 16.5M9.5 12L19 12M16 9L19 12L16 15',
  stroke: 1.5,
};
export const iconMail: IconDef = {
  name: 'mail',
  d: 'M7 5.5L17 5.5C18.93 5.5 20.5 7.07 20.5 9L20.5 15C20.5 16.93 18.93 18.5 17 18.5L7 18.5C5.07 18.5 3.5 16.93 3.5 15L3.5 9C3.5 7.07 5.07 5.5 7 5.5M4.5 7.5L10.8 12.1C11.15 12.36 11.57 12.5 12 12.5C12.43 12.5 12.85 12.36 13.2 12.1L19.5 7.5',
  stroke: 1.5,
};
export const iconMailOpen: IconDef = {
  name: 'mail-open',
  d: 'M3 10L12 4L21 10L21 19C21 19.53 20.79 20.04 20.41 20.41C20.04 20.79 19.53 21 19 21L5 21C4.47 21 3.96 20.79 3.59 20.41C3.21 20.04 3 19.53 3 19L3 10L12 16L21 10',
  stroke: 1.5,
};
export const iconMap: IconDef = {
  name: 'map',
  d: 'M3 6L9 3.5L15 6L21 3.5L21 18L15 20.5L9 18L3 20.5L3 6M9 3.5L9 18M15 6L15 20.5',
  stroke: 1.5,
};
export const iconMaximize: IconDef = {
  name: 'maximize',
  d: 'M4 9L4 4L9 4M15 4L20 4L20 9M20 15L20 20L15 20M9 20L4 20L4 15',
  stroke: 1.5,
};
export const iconMedium: IconDef = {
  name: 'medium',
  d: 'M4.372 7.264a0.78 0.78 0 0 0 -0.252 -0.658L2.252 4.339V4H8.05l4.482 9.905L16.472 4H22v0.339L20.403 5.88a0.47 0.47 0 0 0 -0.177 0.452v11.334a0.47 0.47 0 0 0 0.177 0.452l1.56 1.542V20H14.12v-0.339l1.615 -1.58c0.159 -0.16 0.159 -0.207 0.159 -0.451V8.468L11.402 19.962h-0.606L5.566 8.468v7.704c-0.043 0.324 0.064 0.65 0.29 0.884l2.101 2.568v0.338H2v-0.338l2.1 -2.568a1.03 1.03 0 0 0 0.272 -0.884z',
  fill: true,
};
export const iconMegaphone: IconDef = {
  name: 'megaphone',
  d: 'M3.29 11L3.29 14C3.29 14.27 3.4 14.52 3.58 14.71C3.77 14.89 4.03 15 4.29 15L6.29 15L11.29 19L11.29 6L6.29 10L4.29 10C4.03 10 3.77 10.11 3.58 10.29C3.4 10.48 3.29 10.73 3.29 11M15.29 9C15.72 9.38 16.06 9.84 16.29 10.35C16.52 10.87 16.65 11.43 16.65 12C16.65 12.57 16.52 13.13 16.29 13.65C16.06 14.16 15.72 14.62 15.29 15M18.29 6C19.14 6.75 19.82 7.67 20.29 8.71C20.76 9.74 21 10.86 21 12C21 13.14 20.76 14.26 20.29 15.29C19.82 16.33 19.14 17.25 18.29 18',
  stroke: 1.5,
};
export const iconMenu: IconDef = {
  name: 'menu',
  d: 'M4.5 7L19.5 7M4.5 12L19.5 12M4.5 17L19.5 17',
  stroke: 1.5,
};
export const iconMessage: IconDef = {
  name: 'message',
  d: 'M5 4L19 4C20.1 4 21 4.9 21 6L21 15C21 16.1 20.1 17 19 17L9.5 17L5 20.5L5 17C3.9 17 3 16.1 3 15L3 6C3 4.9 3.9 4 5 4',
  stroke: 1.5,
};
export const iconMessageSquare: IconDef = {
  name: 'message-square',
  d: 'M21 15C21 15.53 20.79 16.04 20.41 16.41C20.04 16.79 19.53 17 19 17L7 17L3 21L3 5C3 4.47 3.21 3.96 3.59 3.59C3.96 3.21 4.47 3 5 3L19 3C19.53 3 20.04 3.21 20.41 3.59C20.79 3.96 21 4.47 21 5L21 15',
  stroke: 1.5,
};
export const iconMic: IconDef = {
  name: 'mic',
  d: 'M12 3L12 3C13.66 3 15 4.34 15 6L15 11C15 12.66 13.66 14 12 14L12 14C10.34 14 9 12.66 9 11L9 6C9 4.34 10.34 3 12 3M5.5 11C5.5 14.6 8.4 17.5 12 17.5C15.6 17.5 18.5 14.6 18.5 11M12 17.5L12 21',
  stroke: 1.5,
};
export const iconMicOff: IconDef = {
  name: 'mic-off',
  d: 'M2 2L22 22M18.9 15C19.47 13.39 19.5 11.63 19 10L19 9.5M5 10C4.98 11.4 5.38 12.77 6.15 13.94C6.91 15.11 8.02 16.03 9.31 16.56C10.6 17.1 12.02 17.24 13.39 16.96C14.76 16.68 16.02 16 17 15M15 9.3L15 5C15 4.32 14.77 3.66 14.34 3.13C13.92 2.6 13.33 2.23 12.67 2.08C12.01 1.93 11.31 2.01 10.7 2.3C10.09 2.6 9.6 3.09 9.3 3.7M9 9L9 12C9.01 12.59 9.19 13.16 9.52 13.64C9.85 14.13 10.31 14.51 10.86 14.73C11.4 14.96 12 15.01 12.57 14.9C13.15 14.79 13.68 14.51 14.1 14.1M12 19L12 22',
  stroke: 1.5,
};
export const iconMinimize: IconDef = {
  name: 'minimize',
  d: 'M9 4L9 9L4 9M15 4L15 9L20 9M9 20L9 15L4 15M15 20L15 15L20 15',
  stroke: 1.5,
};
export const iconMinus: IconDef = { name: 'minus', d: 'M6.5 12L17.5 12', stroke: 1.5 };
export const iconMobile: IconDef = {
  name: 'mobile',
  d: 'M9.75 3L14.25 3C15.77 3 17 4.23 17 5.75L17 18.25C17 19.77 15.77 21 14.25 21L9.75 21C8.23 21 7 19.77 7 18.25L7 5.75C7 4.23 8.23 3 9.75 3M10.75 18L13.25 18',
  stroke: 1.5,
};
export const iconMonitor: IconDef = {
  name: 'monitor',
  d: 'M4 3L20 3C21.1 3 22 3.9 22 5L22 15C22 16.1 21.1 17 20 17L4 17C2.9 17 2 16.1 2 15L2 5C2 3.9 2.9 3 4 3M8 21L12 21L16 21M12 17L12 21',
  stroke: 1.5,
};
export const iconMoon: IconDef = {
  name: 'moon',
  d: 'M19.2 14.2C18.3 14.6 17.3 14.8 16.2 14.8C12.2 14.8 8.9 11.5 8.9 7.5C8.9 6.4 9.1 5.4 9.5 4.5C6.6 5.6 4.5 8.5 4.5 11.8C4.5 16.1 8 19.6 12.3 19.6C15.6 19.6 18.4 17.5 19.2 14.2',
  stroke: 1.5,
};
export const iconMore: IconDef = {
  name: 'more',
  d: 'M5.99 12L6 12M11.99 12L12 12M17.99 12L18 12',
  stroke: 2.25,
};
export const iconMoreVertical: IconDef = {
  name: 'more-vertical',
  d: 'M12 5L12 5.01M12 12L12 12.01M12 19L12 19.01',
  stroke: 1.5,
};
export const iconMove: IconDef = {
  name: 'move',
  d: 'M12 3L12 12L12 21M3 12L12 12L21 12M9 6L12 3L15 6M9 18L12 21L15 18M6 9L3 12L6 15M18 9L21 12L18 15',
  stroke: 1.5,
};
export const iconMusic: IconDef = {
  name: 'music',
  d: 'M9 18L9 5L21 3L21 16M9 18C9 19.66 7.66 21 6 21C4.34 21 3 19.66 3 18C3 16.34 4.34 15 6 15C7.66 15 9 16.34 9 18M21 16C21 17.66 19.66 19 18 19C16.34 19 15 17.66 15 16C15 14.34 16.34 13 18 13C19.66 13 21 14.34 21 16',
  stroke: 1.5,
};
export const iconNavigation: IconDef = {
  name: 'navigation',
  d: 'M12 3L19 21L12 17L5 21L12 3',
  stroke: 1.5,
};
export const iconNewspaper: IconDef = {
  name: 'newspaper',
  d: 'M4 5h13v13a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2zM17 9h3v9a2 2 0 0 1-4 0M8 9h5M8 13h5M8 16h3',
  stroke: 1.5,
};
export const iconPackage: IconDef = {
  name: 'package',
  d: 'M21 8L12 3L3 8L3 16L12 21L21 16L21 8M3 8L12 13L16.5 10.5L21 8M12 13L12 21M7.5 5.5L16.5 10.5',
  stroke: 1.5,
};
export const iconPaperclip: IconDef = {
  name: 'paperclip',
  d: 'M21.08 11.5L13.27 19.3C11.17 21.4 7.67 21.4 5.57 19.3C3.47 17.2 3.47 13.7 5.57 11.6L13.17 4C14.57 2.6 16.87 2.6 18.27 4C19.67 5.4 19.67 7.7 18.27 9.1L10.87 16.5C10.17 17.2 8.97 17.2 8.27 16.5C7.57 15.8 7.57 14.6 8.27 13.9L15.07 7.1',
  stroke: 1.5,
};
export const iconPause: IconDef = { name: 'pause', d: 'M8 5L8 19M16 5L16 19', stroke: 1.5 };
export const iconPenNib: IconDef = {
  name: 'pen-nib',
  d: 'M12 3l6 8-6 10-6-10zM12 3v7.5M10.5 12a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0-3 0',
  stroke: 1.5,
};
export const iconPercent: IconDef = {
  name: 'percent',
  d: 'M19 5L5 19M7 4.5C8.38 4.5 9.5 5.62 9.5 7C9.5 8.38 8.38 9.5 7 9.5C5.62 9.5 4.5 8.38 4.5 7C4.5 5.62 5.62 4.5 7 4.5M17 14.5C18.38 14.5 19.5 15.62 19.5 17C19.5 18.38 18.38 19.5 17 19.5C15.62 19.5 14.5 18.38 14.5 17C14.5 15.62 15.62 14.5 17 14.5',
  stroke: 1.5,
};
export const iconPhone: IconDef = {
  name: 'phone',
  d: 'M5.5 3.5L8.5 3.5L10 8L7.8 9.5C8.9 12 11 14.1 13.5 15.2L15 13L19.5 14.5L19.5 17.5C19.5 18.6 18.6 19.5 17.5 19.5C10 19.5 3.5 13 3.5 5.5C3.5 4.4 4.4 3.5 5.5 3.5',
  stroke: 1.5,
};
export const iconPhoneCall: IconDef = {
  name: 'phone-call',
  d: 'M16.91 3C18.5 3 20.03 3.63 21.15 4.76C22.28 5.88 22.91 7.41 22.91 9M16.91 7C17.44 7 17.95 7.21 18.32 7.59C18.7 7.96 18.91 8.47 18.91 9M22.91 16.9L22.91 19.9C22.91 20.18 22.85 20.46 22.74 20.71C22.63 20.97 22.46 21.2 22.26 21.39C22.05 21.58 21.8 21.72 21.54 21.81C21.27 21.9 20.99 21.93 20.71 21.9C17.64 21.55 14.7 20.49 12.11 18.8C9.69 17.26 7.65 15.22 6.11 12.8C4.42 10.21 3.36 7.27 3.01 4.2C2.98 3.92 3.01 3.64 3.1 3.37C3.19 3.11 3.33 2.86 3.52 2.65C3.71 2.45 3.94 2.28 4.2 2.17C4.45 2.06 4.73 2 5.01 2L8.01 2C8.49 1.99 8.96 2.16 9.33 2.48C9.7 2.79 9.94 3.22 10.01 3.7C10.11 4.6 10.41 5.6 10.71 6.5C10.84 6.86 10.86 7.25 10.77 7.62C10.68 8 10.49 8.33 10.21 8.6L8.91 9.9C10.33 12.4 12.41 14.48 14.91 15.9L16.21 14.6C16.49 14.34 16.83 14.17 17.2 14.1C17.57 14.03 17.96 14.06 18.31 14.2C19.21 14.5 20.21 14.8 21.11 14.9C21.61 14.95 22.06 15.18 22.4 15.55C22.73 15.92 22.91 16.4 22.91 16.9',
  stroke: 1.5,
};
export const iconPieChart: IconDef = {
  name: 'pie-chart',
  d: 'M12 3L12 12L21 12C21 7 17 3 12 3M9.5 5.3C5.8 6.3 3 9.6 3 13.5C3 18.2 6.8 22 11.5 22C15.4 22 18.7 19.3 19.7 15.5',
  stroke: 1.5,
};
export const iconPill: IconDef = {
  name: 'pill',
  d: 'M10.5 20.5C9.54 21.22 8.35 21.57 7.15 21.49C5.95 21.4 4.82 20.89 3.96 20.04C3.11 19.18 2.6 18.05 2.51 16.85C2.43 15.65 2.78 14.46 3.5 13.5L13.5 3.5C14.46 2.78 15.65 2.43 16.85 2.51C18.05 2.6 19.18 3.11 20.04 3.96C20.89 4.82 21.4 5.95 21.49 7.15C21.57 8.35 21.22 9.54 20.5 10.5L10.5 20.5M8.5 8.5L15.5 15.5',
  stroke: 1.5,
};
export const iconPin: IconDef = {
  name: 'pin',
  d: 'M12 20.5C12 20.5 18 15.1 18 10C18 8.41 17.37 6.88 16.24 5.76C15.12 4.63 13.59 4 12 4C10.41 4 8.88 4.63 7.76 5.76C6.63 6.88 6 8.41 6 10C6 15.1 12 20.5 12 20.5M14.25 10C14.25 11.24 13.24 12.25 12 12.25C10.76 12.25 9.75 11.24 9.75 10C9.75 8.76 10.76 7.75 12 7.75C13.24 7.75 14.25 8.76 14.25 10',
  stroke: 1.5,
};
export const iconPlane: IconDef = {
  name: 'plane',
  d: 'M17.61 19.2L15.81 11L19.31 7.5C20.81 6 21.31 4 20.81 3C19.81 2.5 17.81 3 16.31 4.5L12.81 8L4.61 6.2C4.11 6.1 3.71 6.3 3.51 6.7L3.21 7.2C3.01 7.7 3.11 8.2 3.51 8.5L8.81 12L6.81 15L3.81 15L2.81 16L5.81 18L7.81 21L8.81 20L8.81 17L11.81 15L15.31 20.3C15.61 20.7 16.11 20.8 16.61 20.6L17.11 20.4C17.51 20.1 17.71 19.7 17.61 19.2',
  stroke: 1.5,
};
export const iconPlay: IconDef = { name: 'play', d: 'M5 4.5L17 12L5 19.5L5 4.5', stroke: 1.5 };
export const iconPlayCircle: IconDef = {
  name: 'play-circle',
  d: 'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M10 8.5v7l5.5-3.5z',
  stroke: 1.5,
};
export const iconPlug: IconDef = {
  name: 'plug',
  d: 'M9 2v4M15 2v4M6 6h12v4a6 6 0 0 1-12 0zM12 16v6',
  stroke: 1.5,
};
export const iconPlus: IconDef = {
  name: 'plus',
  d: 'M12 6.5L12 12L12 17.5M6.5 12L12 12L17.5 12',
  stroke: 1.5,
};
export const iconPlusCircle: IconDef = {
  name: 'plus-circle',
  d: 'M12 3C16.97 3 21 7.03 21 12C21 16.97 16.97 21 12 21C7.03 21 3 16.97 3 12C3 7.03 7.03 3 12 3M12 8L12 16M8 12L16 12',
  stroke: 1.5,
};
export const iconPower: IconDef = {
  name: 'power',
  d: 'M12 3L12 12M6.6 6.6C5.41 7.69 4.58 9.11 4.21 10.68C3.84 12.25 3.96 13.9 4.54 15.4C5.13 16.9 6.15 18.19 7.48 19.1C8.81 20.02 10.39 20.5 12 20.5C13.61 20.5 15.19 20.02 16.52 19.1C17.85 18.19 18.87 16.9 19.46 15.4C20.04 13.9 20.16 12.25 19.79 10.68C19.42 9.11 18.59 7.69 17.4 6.6',
  stroke: 1.5,
};
export const iconPrinter: IconDef = {
  name: 'printer',
  d: 'M7 8L7 3.5L17 3.5L17 8M5.5 8L18.5 8C19.88 8 21 9.12 21 10.5L21 14.5C21 15.88 19.88 17 18.5 17L5.5 17C4.12 17 3 15.88 3 14.5L3 10.5C3 9.12 4.12 8 5.5 8M7 14L17 14L17 20.5L7 20.5L7 14',
  stroke: 1.5,
};
export const iconQuote: IconDef = {
  name: 'quote',
  d: 'M7 7h4v4c0 3-2 5-4 6M14 7h4v4c0 3-2 5-4 6',
  stroke: 1.5,
};
export const iconReceipt: IconDef = {
  name: 'receipt',
  d: 'M5.5 3L18.5 3L18.5 21L16 19.5L13.5 21L11 19.5L8.5 21L5.5 19.5L5.5 3M9 8L15 8M9 12L15 12M9 16L12 16',
  stroke: 1.5,
};
export const iconRedo: IconDef = {
  name: 'redo',
  d: 'M15 14L20 9L15 4M20 9L9.5 9C8.04 9 6.64 9.58 5.61 10.61C4.58 11.64 4 13.04 4 14.5C4 15.96 4.58 17.36 5.61 18.39C6.64 19.42 8.04 20 9.5 20L13 20',
  stroke: 1.5,
};
export const iconRefresh: IconDef = {
  name: 'refresh',
  d: 'M19.5 12C19.5 16.14 16.14 19.5 12 19.5C7.86 19.5 4.5 16.14 4.5 12C4.5 7.86 7.86 4.5 12 4.5C14.5 4.5 16.7 5.72 18.06 7.6M18.5 4L18.5 7.75L14.75 7.75',
  stroke: 1.5,
};
export const iconResize: IconDef = { name: 'resize', d: 'M11 11L19 19M11 16L14 19', stroke: 1.5 };
export const iconRocket: IconDef = {
  name: 'rocket',
  d: 'M4 16.5C2.5 17.8 2 21.5 2 21.5C2 21.5 5.7 21 7 19.5C7.7 18.7 7.7 17.4 6.9 16.6C6.51 16.23 6 16.02 5.47 16C4.94 15.99 4.41 16.16 4 16.5M11.5 15L8.5 12C9.04 10.64 9.71 9.33 10.5 8.1C11.66 6.23 13.28 4.69 15.21 3.62C17.13 2.55 19.3 1.99 21.5 2C21.5 4.7 20.7 9.5 15.5 13C14.24 13.8 12.9 14.47 11.5 15M8.5 12L3.5 12C3.5 12 4.1 9 5.5 8C7.1 6.9 10.5 8 10.5 8M11.5 15L11.5 20C11.5 20 14.5 19.4 15.5 18C16.6 16.4 15.5 13 15.5 13',
  stroke: 1.5,
};
export const iconRss: IconDef = {
  name: 'rss',
  d: 'M4 11C6.39 11 8.68 11.95 10.36 13.64C12.05 15.32 13 17.61 13 20M4 4C8.24 4 12.31 5.69 15.31 8.69C18.31 11.69 20 15.76 20 20M6 19C6 19.55 5.55 20 5 20C4.45 20 4 19.55 4 19C4 18.45 4.45 18 5 18C5.55 18 6 18.45 6 19',
  stroke: 1.5,
};
export const iconSave: IconDef = {
  name: 'save',
  d: 'M5 3.5L16 3.5L20.5 8L20.5 19C20.5 19.8 19.8 20.5 19 20.5L5 20.5C4.2 20.5 3.5 19.8 3.5 19L3.5 5C3.5 4.2 4.2 3.5 5 3.5M7.5 3.5L7.5 8L15 8L15 3.5M7.5 20.5L7.5 14L16.5 14L16.5 20.5',
  stroke: 1.5,
};
export const iconScale: IconDef = {
  name: 'scale',
  d: 'M7 3L17 3C19.21 3 21 4.79 21 7L21 17C21 19.21 19.21 21 17 21L7 21C4.79 21 3 19.21 3 17L3 7C3 4.79 4.79 3 7 3M8 9C8.47 8.38 9.07 7.88 9.76 7.53C10.46 7.18 11.22 7 12 7C12.78 7 13.54 7.18 14.24 7.53C14.93 7.88 15.53 8.38 16 9L13.5 11.5C13.31 11.29 13.08 11.12 12.82 11C12.56 10.88 12.28 10.82 12 10.82C11.72 10.82 11.44 10.88 11.18 11C10.92 11.12 10.69 11.29 10.5 11.5L8 9',
  stroke: 1.5,
};
export const iconScissors: IconDef = {
  name: 'scissors',
  d: 'M10 6C10 7.66 8.66 9 7 9C5.34 9 4 7.66 4 6C4 4.34 5.34 3 7 3C8.66 3 10 4.34 10 6M10 18C10 19.66 8.66 21 7 21C5.34 21 4 19.66 4 18C4 16.34 5.34 15 7 15C8.66 15 10 16.34 10 18M21 4L13 12L9.1 15.9M15.5 14.5L21 20M9.1 8.1L13 12',
  stroke: 1.5,
};
export const iconSearch: IconDef = {
  name: 'search',
  d: 'M17 10.5C17 14.09 14.09 17 10.5 17C6.91 17 4 14.09 4 10.5C4 6.91 6.91 4 10.5 4C14.09 4 17 6.91 17 10.5M15.5 15.5L20 20',
  stroke: 1.5,
};
export const iconSend: IconDef = {
  name: 'send',
  d: 'M20 4L10.5 13.5M20 4L14 20L10.5 13.5L4 10L20 4',
  stroke: 1.5,
};
export const iconServer: IconDef = {
  name: 'server',
  d: 'M5 3L19 3C20.1 3 21 3.9 21 5L21 9C21 10.1 20.1 11 19 11L5 11C3.9 11 3 10.1 3 9L3 5C3 3.9 3.9 3 5 3M5 13L19 13C20.1 13 21 13.9 21 15L21 19C21 20.1 20.1 21 19 21L5 21C3.9 21 3 20.1 3 19L3 15C3 13.9 3.9 13 5 13M7 7L7.01 7M7 17L7.01 17',
  stroke: 1.5,
};
export const iconSettings: IconDef = {
  name: 'settings',
  d: 'M12 15C13.66 15 15 13.66 15 12C15 10.34 13.66 9 12 9C10.34 9 9 10.34 9 12C9 13.66 10.34 15 12 15M19.4 13.5L20.5 12L19.4 10.5L19.9 8.7L18.2 7.8L17.9 6L16.1 5.8L15 4.4L13.3 5.1L12 3.8L10.7 5.1L9 4.4L7.9 5.8L6.1 6L5.8 7.8L4.1 8.7L4.6 10.5L3.5 12L4.6 13.5L4.1 15.3L5.8 16.2L6.1 18L7.9 18.2L9 19.6L10.7 18.9L12 20.2L13.3 18.9L15 19.6L16.1 18.2L17.9 18L18.2 16.2L19.9 15.3L19.4 13.5',
  stroke: 1.5,
};
export const iconShare: IconDef = {
  name: 'share',
  d: 'M18 2.5C19.38 2.5 20.5 3.62 20.5 5C20.5 6.38 19.38 7.5 18 7.5C16.62 7.5 15.5 6.38 15.5 5C15.5 3.62 16.62 2.5 18 2.5M6 9.5C7.38 9.5 8.5 10.62 8.5 12C8.5 13.38 7.38 14.5 6 14.5C4.62 14.5 3.5 13.38 3.5 12C3.5 10.62 4.62 9.5 6 9.5M18 16.5C19.38 16.5 20.5 17.62 20.5 19C20.5 20.38 19.38 21.5 18 21.5C16.62 21.5 15.5 20.38 15.5 19C15.5 17.62 16.62 16.5 18 16.5M8.2 10.8L15.8 6.2M8.2 13.2L15.8 17.8',
  stroke: 1.5,
};
export const iconShield: IconDef = {
  name: 'shield',
  d: 'M12 3L19.5 6L19.5 11.5C19.5 16 16.3 19.5 12 21C7.7 19.5 4.5 16 4.5 11.5L4.5 6L12 3M9 12L11 14L15 10',
  stroke: 1.5,
};
export const iconShieldCheck: IconDef = {
  name: 'shield-check',
  d: 'M12 22C12 22 20 18 20 12L20 5L12 2L4 5L4 12C4 18 12 22 12 22M9 12L11 14L15 10',
  stroke: 1.5,
};
export const iconSkipBack: IconDef = {
  name: 'skip-back',
  d: 'M19 20L9 12L19 4L19 20M5 19L5 5',
  stroke: 1.5,
};
export const iconSkipForward: IconDef = {
  name: 'skip-forward',
  d: 'M5 4L15 12L5 20L5 4M19 5L19 19',
  stroke: 1.5,
};
export const iconSliders: IconDef = {
  name: 'sliders',
  d: 'M4 7L13 7M17 7L20 7M4 17L7 17M11 17L20 17M15 5C16.1 5 17 5.9 17 7C17 8.1 16.1 9 15 9C13.9 9 13 8.1 13 7C13 5.9 13.9 5 15 5M9 15C10.1 15 11 15.9 11 17C11 18.1 10.1 19 9 19C7.9 19 7 18.1 7 17C7 15.9 7.9 15 9 15',
  stroke: 1.5,
};
export const iconSmile: IconDef = {
  name: 'smile',
  d: 'M12 3C16.97 3 21 7.03 21 12C21 16.97 16.97 21 12 21C7.03 21 3 16.97 3 12C3 7.03 7.03 3 12 3M8.5 14C9.3 15.3 10.6 16 12 16C13.4 16 14.7 15.3 15.5 14M9 9.5L9 9.51M15 9.5L15 9.51',
  stroke: 1.5,
};
export const iconSnowflake: IconDef = {
  name: 'snowflake',
  d: 'M12 2L12 12L12 22M4 7L12 12L20 17M20 7L12 12L4 17M9 4L12 6L15 4M9 20L12 18L15 20',
  stroke: 1.5,
};
export const iconSort: IconDef = {
  name: 'sort',
  d: 'M8 9.5L12 5.5L16 9.5M8 14.5L12 18.5L16 14.5',
  stroke: 1.5,
};
export const iconSparkles: IconDef = {
  name: 'sparkles',
  d: 'M9 3L10.6 7.4L15 9L10.6 10.6L9 15L7.4 10.6L3 9L7.4 7.4L9 3M17 14L17.8 16.2L20 17L17.8 17.8L17 20L16.2 17.8L14 17L16.2 16.2L17 14',
  stroke: 1.5,
};
export const iconSpinner: IconDef = {
  name: 'spinner',
  d: 'M12 4C13.58 4 15.13 4.47 16.44 5.35C17.76 6.23 18.79 7.48 19.39 8.94C20 10.4 20.15 12.01 19.85 13.56C19.54 15.11 18.78 16.54 17.66 17.66C16.54 18.78 15.11 19.54 13.56 19.85C12.01 20.15 10.4 20 8.94 19.39C7.48 18.79 6.23 17.76 5.35 16.44C4.47 15.13 4 13.58 4 12',
  stroke: 1.5,
};
export const iconStar: IconDef = {
  name: 'star',
  d: 'M12 4.5L14.2 9.1L19.2 9.7L15.5 13.2L16.5 18.2L12 15.7L7.5 18.2L8.5 13.2L4.8 9.7L9.8 9.1L12 4.5',
  stroke: 1.5,
};
export const iconStop: IconDef = {
  name: 'stop',
  d: 'M7 5L17 5C18.1 5 19 5.9 19 7L19 17C19 18.1 18.1 19 17 19L7 19C5.9 19 5 18.1 5 17L5 7C5 5.9 5.9 5 7 5',
  stroke: 1.5,
};
export const iconStore: IconDef = {
  name: 'store',
  d: 'M4 9.5L4 20L20 20L20 9.5M3 9.5L4.5 4L19.5 4L21 9.5L3 9.5M9.5 20L9.5 14.5L14.5 14.5L14.5 20',
  stroke: 1.5,
};
export const iconSun: IconDef = {
  name: 'sun',
  d: 'M12 15.5C13.93 15.5 15.5 13.93 15.5 12C15.5 10.07 13.93 8.5 12 8.5C10.07 8.5 8.5 10.07 8.5 12C8.5 13.93 10.07 15.5 12 15.5M12 3.5L12 5M12 19L12 20.5M3.5 12L5 12M19 12L20.5 12M6 6L7.05 7.05M16.95 16.95L18 18M6 18L7.05 16.95M16.95 7.05L18 6',
  stroke: 1.5,
};
export const iconTablet: IconDef = {
  name: 'tablet',
  d: 'M6 2L18 2C19.1 2 20 2.9 20 4L20 20C20 21.1 19.1 22 18 22L6 22C4.9 22 4 21.1 4 20L4 4C4 2.9 4.9 2 6 2M12 18L12.01 18',
  stroke: 1.5,
};
export const iconTag: IconDef = {
  name: 'tag',
  d: 'M2.9 4.5L2.9 11L12.4 20.5C13.2 21.3 14.4 21.3 15.2 20.5L20.4 15.3C21.2 14.5 21.2 13.3 20.4 12.5L10.9 3L4.4 3C3.6 3 2.9 3.7 2.9 4.5M7.4 6.3C8.06 6.3 8.6 6.84 8.6 7.5C8.6 8.16 8.06 8.7 7.4 8.7C6.74 8.7 6.2 8.16 6.2 7.5C6.2 6.84 6.74 6.3 7.4 6.3',
  stroke: 1.5,
};
export const iconTarget: IconDef = {
  name: 'target',
  d: 'M21 12C21 16.97 16.97 21 12 21C7.03 21 3 16.97 3 12C3 7.03 7.03 3 12 3C16.97 3 21 7.03 21 12M17 12C17 14.76 14.76 17 12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7C14.76 7 17 9.24 17 12M13 12C13 12.55 12.55 13 12 13C11.45 13 11 12.55 11 12C11 11.45 11.45 11 12 11C12.55 11 13 11.45 13 12',
  stroke: 1.5,
};
export const iconTerminal: IconDef = {
  name: 'terminal',
  d: 'M5 4L19 4C20.1 4 21 4.9 21 6L21 18C21 19.1 20.1 20 19 20L5 20C3.9 20 3 19.1 3 18L3 6C3 4.9 3.9 4 5 4M7 9L10 12L7 15M13 15L17 15',
  stroke: 1.5,
};
export const iconTextCursor: IconDef = {
  name: 'text-cursor',
  d: 'M9 4h1a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H9M15 4h-1a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h1M10 12h4',
  stroke: 1.5,
};
export const iconThumbsDown: IconDef = {
  name: 'thumbs-down',
  d: 'M17.76 14L17.76 3M9.76 18.1L10.76 14L4.96 14C4.66 13.99 4.36 13.92 4.1 13.78C3.83 13.65 3.59 13.45 3.41 13.21C3.22 12.97 3.1 12.69 3.04 12.39C2.98 12.1 2.99 11.79 3.06 11.5L5.36 4.5C5.47 4.08 5.72 3.7 6.06 3.43C6.4 3.16 6.83 3.01 7.26 3L17.76 3L20.76 3C21.03 3 21.28 3.11 21.47 3.29C21.66 3.48 21.76 3.73 21.76 4L21.76 13C21.76 13.27 21.66 13.52 21.47 13.71C21.28 13.89 21.03 14 20.76 14L17.76 14L13.76 21C13.34 21.42 12.79 21.68 12.19 21.73C11.6 21.78 11 21.61 10.52 21.26C10.04 20.91 9.7 20.4 9.56 19.82C9.42 19.24 9.49 18.63 9.76 18.1',
  stroke: 1.5,
};
export const iconThumbsUp: IconDef = {
  name: 'thumbs-up',
  d: 'M7.24 20L4.24 20C3.64 20 3.24 19.6 3.24 19L3.24 11.5C3.24 10.9 3.64 10.5 4.24 10.5L7.24 10.5L7.24 20M7.24 10.5L11.24 3.5C12.64 3.5 13.74 4.6 13.74 6L13.74 9L18.54 9C19.84 9 20.74 10.2 20.44 11.4L18.94 18.4C18.74 19.3 17.94 20 16.94 20L7.24 20',
  stroke: 1.5,
};
export const iconTicket: IconDef = {
  name: 'ticket',
  d: 'M2 9C1.2 9 0.44 9.32 -0.12 9.88C-0.68 10.44 -1 11.2 -1 12C-1 12.8 -0.68 13.56 -0.12 14.12C0.44 14.68 1.2 15 2 15L2 18C2 18.53 2.21 19.04 2.59 19.41C2.96 19.79 3.47 20 4 20L20 20C20.53 20 21.04 19.79 21.41 19.41C21.79 19.04 22 18.53 22 18L22 15C22.8 15 23.56 14.68 24.12 14.12C24.68 13.56 25 12.8 25 12C25 11.2 24.68 10.44 24.12 9.88C23.56 9.32 22.8 9 22 9L22 6C22 5.47 21.79 4.96 21.41 4.59C21.04 4.21 20.53 4 20 4L4 4C3.47 4 2.96 4.21 2.59 4.59C2.21 4.96 2 5.47 2 6L2 9M13 5L13 7M13 11L13 13M13 17L13 19',
  stroke: 1.5,
};
export const iconTimer: IconDef = {
  name: 'timer',
  d: 'M20 14C20 18.42 16.42 22 12 22C7.58 22 4 18.42 4 14C4 9.58 7.58 6 12 6C16.42 6 20 9.58 20 14M10 2L14 2M12 14L15 11',
  stroke: 1.5,
};
export const iconTrash: IconDef = {
  name: 'trash',
  d: 'M4.5 7L19.5 7M9.5 7L9.5 5.5C9.5 4.95 9.95 4.5 10.5 4.5L13.5 4.5C14.05 4.5 14.5 4.95 14.5 5.5L14.5 7M6.5 7L7.4 18.6C7.46 19.12 7.9 19.5 8.4 19.5L15.6 19.5C16.1 19.5 16.54 19.12 16.6 18.6L17.5 7M10 11L10 16M14 11L14 16',
  stroke: 1.5,
};
export const iconTrendingUp: IconDef = {
  name: 'trending-up',
  d: 'M3 17L9 11L13 15L21 7M15 7L21 7L21 13',
  stroke: 1.5,
};
export const iconTruck: IconDef = {
  name: 'truck',
  d: 'M2.5 6L14.5 6L14.5 16.5L2.5 16.5L2.5 6M14.5 9.5L18.5 9.5L21.5 13L21.5 16.5L14.5 16.5M7 15.5C8.1 15.5 9 16.4 9 17.5C9 18.6 8.1 19.5 7 19.5C5.9 19.5 5 18.6 5 17.5C5 16.4 5.9 15.5 7 15.5M17.5 15.5C18.6 15.5 19.5 16.4 19.5 17.5C19.5 18.6 18.6 19.5 17.5 19.5C16.4 19.5 15.5 18.6 15.5 17.5C15.5 16.4 16.4 15.5 17.5 15.5',
  stroke: 1.5,
};
export const iconType: IconDef = {
  name: 'type',
  d: 'M4 7L4 4L12 4L20 4L20 7M9 20L12 20L15 20M12 4L12 20',
  stroke: 1.5,
};
export const iconUnderline: IconDef = {
  name: 'underline',
  d: 'M6 4L6 10C6 11.59 6.63 13.12 7.76 14.24C8.88 15.37 10.41 16 12 16C13.59 16 15.12 15.37 16.24 14.24C17.37 13.12 18 11.59 18 10L18 4M4 21L20 21',
  stroke: 1.5,
};
export const iconUndo: IconDef = {
  name: 'undo',
  d: 'M9 14L4 9L9 4M4 9L14.5 9C15.96 9 17.36 9.58 18.39 10.61C19.42 11.64 20 13.04 20 14.5C20 15.96 19.42 17.36 18.39 18.39C17.36 19.42 15.96 20 14.5 20L11 20',
  stroke: 1.5,
};
export const iconUnlock: IconDef = {
  name: 'unlock',
  d: 'M8 11L16 11C17.66 11 19 12.34 19 14L19 18C19 19.66 17.66 21 16 21L8 21C6.34 21 5 19.66 5 18L5 14C5 12.34 6.34 11 8 11M8.5 11L8.5 7.5C8.5 5.6 10.1 4 12 4C13.6 4 14.9 5.1 15.3 6.5',
  stroke: 1.5,
};
export const iconUpload: IconDef = {
  name: 'upload',
  d: 'M12 15L12 4M7 8.5L12 4L17 8.5M5 19.5L19 19.5',
  stroke: 1.5,
};
export const iconUser: IconDef = {
  name: 'user',
  d: 'M15.75 8.5C15.75 10.57 14.07 12.25 12 12.25C9.93 12.25 8.25 10.57 8.25 8.5C8.25 6.43 9.93 4.75 12 4.75C14.07 4.75 15.75 6.43 15.75 8.5M5.5 19.5C6.4 16.4 9 14.5 12 14.5C15 14.5 17.6 16.4 18.5 19.5',
  stroke: 1.5,
};
export const iconUserCheck: IconDef = {
  name: 'user-check',
  d: 'M13 8C13 10.21 11.21 12 9 12C6.79 12 5 10.21 5 8C5 5.79 6.79 4 9 4C11.21 4 13 5.79 13 8M2 21L2 20C2 18.41 2.63 16.88 3.76 15.76C4.88 14.63 6.41 14 8 14L10 14C11.59 14 13.12 14.63 14.24 15.76C15.37 16.88 16 18.41 16 20L16 21M16 11L18 13L22 9',
  stroke: 1.5,
};
export const iconUserMinus: IconDef = {
  name: 'user-minus',
  d: 'M13 8C13 10.21 11.21 12 9 12C6.79 12 5 10.21 5 8C5 5.79 6.79 4 9 4C11.21 4 13 5.79 13 8M2 21L2 20C2 18.41 2.63 16.88 3.76 15.76C4.88 14.63 6.41 14 8 14L10 14C11.59 14 13.12 14.63 14.24 15.76C15.37 16.88 16 18.41 16 20L16 21M17 11L22 11',
  stroke: 1.5,
};
export const iconUserPlus: IconDef = {
  name: 'user-plus',
  d: 'M8.5 4.5C10.43 4.5 12 6.07 12 8C12 9.93 10.43 11.5 8.5 11.5C6.57 11.5 5 9.93 5 8C5 6.07 6.57 4.5 8.5 4.5M2 20C2 16.4 4.9 14 8.5 14C10.5 14 12.2 14.7 13.4 15.9M17.5 13L17.5 19M14.5 16L20.5 16',
  stroke: 1.5,
};
export const iconUserX: IconDef = {
  name: 'user-x',
  d: 'M13 8C13 10.21 11.21 12 9 12C6.79 12 5 10.21 5 8C5 5.79 6.79 4 9 4C11.21 4 13 5.79 13 8M2 21L2 20C2 18.41 2.63 16.88 3.76 15.76C4.88 14.63 6.41 14 8 14L10 14C11.59 14 13.12 14.63 14.24 15.76C15.37 16.88 16 18.41 16 20L16 21M17 8L19.5 10.5L22 13M22 8L19.5 10.5L17 13',
  stroke: 1.5,
};
export const iconUsers: IconDef = {
  name: 'users',
  d: 'M9 4.5C10.93 4.5 12.5 6.07 12.5 8C12.5 9.93 10.93 11.5 9 11.5C7.07 11.5 5.5 9.93 5.5 8C5.5 6.07 7.07 4.5 9 4.5M2.5 20C2.5 16.4 5.4 14 9 14C12.6 14 15.5 16.4 15.5 20M16 4.7C17.6 5.2 18.5 6.5 18.5 8C18.5 9.5 17.6 10.8 16 11.3M18 14.3C20 15 21.5 17 21.5 20',
  stroke: 1.5,
};
export const iconUtensils: IconDef = {
  name: 'utensils',
  d: 'M3 2L3 9C3 10.1 3.9 11 5 11L6 11L7 11C7.53 11 8.04 10.79 8.41 10.41C8.79 10.04 9 9.53 9 9L9 2M6 2L6 11L6 22M21 15L21 2C19.67 2 18.4 2.53 17.46 3.46C16.53 4.4 16 5.67 16 7L16 13C16 14.1 16.9 15 18 15L21 15L21 22',
  stroke: 1.5,
};
export const iconVideo: IconDef = {
  name: 'video',
  d: 'M5.5 6L12.5 6C14.16 6 15.5 7.34 15.5 9L15.5 15C15.5 16.66 14.16 18 12.5 18L5.5 18C3.84 18 2.5 16.66 2.5 15L2.5 9C2.5 7.34 3.84 6 5.5 6M15.5 10.5L21.5 7L21.5 17L15.5 13.5',
  stroke: 1.5,
};
export const iconVolume: IconDef = {
  name: 'volume',
  d: 'M3.77 9.5L7.27 9.5L11.77 5.5L11.77 18.5L7.27 14.5L3.77 14.5L3.77 9.5M15.27 9C16.27 10.5 16.27 13.5 15.27 15M18.27 6.5C20.57 9.5 20.57 14.5 18.27 17.5',
  stroke: 1.5,
};
export const iconVolumeOff: IconDef = {
  name: 'volume-off',
  d: 'M11 5L6 9L2 9L2 15L6 15L11 19L11 5M22 9L19 12L16 15M16 9L19 12L22 15',
  stroke: 1.5,
};
export const iconWallet: IconDef = {
  name: 'wallet',
  d: 'M6 6.5L18 6.5C19.66 6.5 21 7.84 21 9.5L21 17C21 18.66 19.66 20 18 20L6 20C4.34 20 3 18.66 3 17L3 9.5C3 7.84 4.34 6.5 6 6.5L15.2 3.8C16.3 3.5 17.5 4.3 17.5 5.5L17.5 6.5M16 13.25L17.5 13.25',
  stroke: 1.5,
};
export const iconWarning: IconDef = {
  name: 'warning',
  d: 'M10.3 4.6L3.4 16.6C3.23 16.9 3.13 17.24 3.13 17.59C3.13 17.94 3.22 18.28 3.39 18.59C3.56 18.89 3.81 19.14 4.11 19.32C4.41 19.5 4.75 19.59 5.1 19.6L18.9 19.6C19.25 19.59 19.59 19.5 19.89 19.32C20.19 19.14 20.44 18.89 20.61 18.59C20.78 18.28 20.87 17.94 20.87 17.59C20.87 17.24 20.77 16.9 20.6 16.6L13.7 4.6C13.52 4.31 13.27 4.07 12.97 3.91C12.68 3.74 12.34 3.65 12 3.65C11.66 3.65 11.32 3.74 11.03 3.91C10.73 4.07 10.48 4.31 10.3 4.6M12 9.5L12 13.5M12 16.6L12 16.61',
  stroke: 1.5,
};
export const iconWatch: IconDef = {
  name: 'watch',
  d: 'M9 6L15 6C16.66 6 18 7.34 18 9L18 15C18 16.66 16.66 18 15 18L9 18C7.34 18 6 16.66 6 15L6 9C6 7.34 7.34 6 9 6L10 2L14 2L15 6M9 18L10 22L14 22L15 18M12 10L12 12L13 13',
  stroke: 1.5,
};
export const iconWhatsapp: IconDef = {
  name: 'whatsapp',
  d: 'M11.516 2.012C6.206 2.262 2.017 6.652 2.033 11.929a9.8 9.8 0 0 0 1.085 4.465L2.06 21.495a0.387 0.387 0 0 0 0.47 0.453l5.034 -1.184a10 10 0 0 0 4.284 1.032c5.427 0.083 9.951 -4.195 10.12 -9.58C22.15 6.441 17.351 1.735 11.516 2.011zm6.007 15.367a7.78 7.78 0 0 1 -5.52 2.27 7.8 7.8 0 0 1 -3.474 -0.808l-0.701 -0.347 -3.087 0.726 0.65 -3.131 -0.346 -0.672A7.6 7.6 0 0 1 4.197 11.9c0 -2.07 0.812 -4.017 2.286 -5.48a7.85 7.85 0 0 1 5.52 -2.271c2.086 0 4.046 0.806 5.52 2.27a7.67 7.67 0 0 1 2.287 5.48c0 2.052 -0.825 4.03 -2.287 5.481zM16.842 14.045l-1.931 -0.55a0.72 0.72 0 0 0 -0.713 0.186l-0.472 0.478a0.71 0.71 0 0 1 -0.765 0.16c-0.913 -0.367 -2.835 -2.063 -3.326 -2.912a0.69 0.69 0 0 1 0.056 -0.774l0.412 -0.53a0.71 0.71 0 0 0 0.089 -0.726L9.38 7.553a0.723 0.723 0 0 0 -1.125 -0.256c-0.539 0.453 -1.179 1.14 -1.256 1.903 -0.137 1.343 0.443 3.036 2.637 5.07 2.535 2.349 4.566 2.66 5.887 2.341 0.75 -0.18 1.35 -0.903 1.727 -1.494a0.713 0.713 0 0 0 -0.408 -1.072',
  fill: true,
};
export const iconWifi: IconDef = {
  name: 'wifi',
  d: 'M2.5 9C7.8 4.3 16.2 4.3 21.5 9M5.5 12.5C9.2 9.3 14.8 9.3 18.5 12.5M8.7 16C10.6 14.5 13.4 14.5 15.3 16M12 19.5L12 19.51',
  stroke: 1.5,
};
export const iconWind: IconDef = {
  name: 'wind',
  d: 'M9.67 4.6C9.9 4.36 10.18 4.19 10.5 4.09C10.82 3.99 11.15 3.97 11.48 4.04C11.8 4.1 12.11 4.24 12.36 4.45C12.62 4.66 12.82 4.93 12.94 5.24C13.07 5.54 13.12 5.88 13.08 6.21C13.05 6.54 12.93 6.85 12.75 7.12C12.56 7.4 12.31 7.62 12.02 7.77C11.72 7.93 11.4 8 11.07 8L2.07 8M12.67 19.4C12.9 19.64 13.18 19.81 13.5 19.91C13.82 20.01 14.15 20.03 14.48 19.96C14.8 19.9 15.11 19.76 15.36 19.55C15.62 19.34 15.82 19.07 15.94 18.76C16.07 18.46 16.12 18.12 16.08 17.79C16.05 17.46 15.93 17.15 15.75 16.88C15.56 16.6 15.31 16.38 15.02 16.23C14.72 16.07 14.4 16 14.07 16L2.07 16M17.77 7.7C18.06 7.42 18.42 7.21 18.81 7.1C19.2 6.99 19.61 6.97 20.01 7.05C20.4 7.13 20.78 7.31 21.09 7.57C21.4 7.83 21.65 8.16 21.81 8.54C21.96 8.91 22.03 9.32 21.99 9.72C21.95 10.13 21.82 10.52 21.6 10.86C21.38 11.2 21.08 11.48 20.72 11.68C20.37 11.88 19.97 11.99 19.57 12L2.07 12',
  stroke: 1.5,
};
export const iconWorkflow: IconDef = {
  name: 'workflow',
  d: 'M4 4h6v6H4zM14 14h6v6h-6zM7 10v4a3 3 0 0 0 3 3h4',
  stroke: 1.5,
};
export const iconWrench: IconDef = {
  name: 'wrench',
  d: 'M15 4a4 4 0 0 0-4.6 5.4L4 15.8 6.2 18l6.4-6.4A4 4 0 0 0 18 7l-2.5 2.5-2-.5-.5-2z',
  stroke: 1.5,
};
export const iconX: IconDef = {
  name: 'x',
  d: 'M17.75 2.938h3.068l-6.7 7.678L22 21.062h-6.171l-4.834 -6.338 -5.531 6.338H2.395l7.166 -8.213L2 2.938h6.329l4.369 5.791L17.751 2.938Zm-1.075 16.285h1.7L7.404 4.681H5.581z',
  fill: true,
};
export const iconZap: IconDef = {
  name: 'zap',
  d: 'M13.5 2.5L5 13.5L12 13.5L11 21.5L19.5 10.5L12.5 10.5L13.5 2.5',
  stroke: 1.5,
};
export const iconZoomIn: IconDef = {
  name: 'zoom-in',
  d: 'M18 11C18 14.87 14.87 18 11 18C7.13 18 4 14.87 4 11C4 7.13 7.13 4 11 4C14.87 4 18 7.13 18 11M20 20L16 16M11 8L11 11L11 14M8 11L11 11L14 11',
  stroke: 1.5,
};
export const iconZoomOut: IconDef = {
  name: 'zoom-out',
  d: 'M18 11C18 14.87 14.87 18 11 18C7.13 18 4 14.87 4 11C4 7.13 7.13 4 11 4C14.87 4 18 7.13 18 11M20 20L16 16M8 11L14 11',
  stroke: 1.5,
};
