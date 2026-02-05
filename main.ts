import { Application } from "@oak/oak";

const app = new Application();

app.use(async function (ctx, next) {
  try {
    await ctx.send({
      root: Deno.cwd() + "/assets",
      index: "index.html",
    });
  } catch {
    await next();
  }
});

app.listen({ port: 8000 });
console.log("Server started.");
