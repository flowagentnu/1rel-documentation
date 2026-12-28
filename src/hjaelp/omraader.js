import {
  IconCalendarEvent,
  IconClock,
  IconDeviceMobile,
  IconFileText,
  IconFolder,
  IconReceipt,
  IconRocket,
  IconSettings,
  IconTool,
} from '@tabler/icons-react';

export const ICONS = {
  'kom-i-gang': IconRocket,
  sager: IconFolder,
  tilbud: IconFileText,
  opgaver: IconCalendarEvent,
  appen: IconDeviceMobile,
  tid: IconClock,
  faktura: IconReceipt,
  udstyr: IconTool,
  indstillinger: IconSettings,
};

// A job from the first call to the payment: what happens, and the section that helps with it.
export const JOURNEY = [
  ['sager', 'Kunden ringer', 'Opret sagen'],
  ['tilbud', 'Kunden vil have en pris', 'Send et tilbud'],
  ['opgaver', 'Jobbet skal planlægges', 'Fordel opgaverne'],
  ['appen', 'Montøren er på jobbet', 'Brug appen'],
  ['tid', 'Timerne er skrevet på', 'Godkend dem'],
  ['faktura', 'Jobbet er færdigt', 'Send regningen'],
];
