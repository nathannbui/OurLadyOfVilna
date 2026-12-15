/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_SHOW_UNVERIFIED?: string;
  readonly DEV_STAFF_EMAIL?: string;
}

declare namespace App {
  interface Locals {
    staff?: import('./lib/db').Staff;
  }
}
