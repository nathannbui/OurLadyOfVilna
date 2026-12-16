/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SHOW_UNVERIFIED?: string;
  readonly DEV_STAFF_EMAIL?: string;
  readonly DEV_FAKE_TRANSLATE?: string;
}

declare namespace App {
  interface Locals {
    staff?: import('./lib/db').Staff;
    /** D-26: the visitor's language and the address they asked for (before the internal /en/ or /vi/ rewrite). */
    lang?: import('./lib/i18n').Lang;
    publicPath?: string;
  }
}
