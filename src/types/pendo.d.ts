declare global {
  // eslint-disable-next-line no-var
  var pendo:
    | {
        track(
          eventName: string,
          properties?: Record<string, string | number | boolean>,
        ): void;
      }
    | undefined;
}

export {};
