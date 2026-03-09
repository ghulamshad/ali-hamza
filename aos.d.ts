declare module "aos" {
  interface AOSOptions {
    duration?: number;
    once?: boolean;
    offset?: number;
  }
  function init(options?: AOSOptions): void;
}
