// vite-imagetools `as=picture` imports: one srcset per format plus a fallback.
declare module "*&as=picture" {
  const picture: {
    sources: Record<string, string>;
    img: { src: string; w: number; h: number };
  };
  export default picture;
}
