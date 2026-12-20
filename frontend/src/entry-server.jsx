import { StrictMode } from "react";
import { PassThrough } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";

export function render(pathname) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    const output = new PassThrough();
    let renderError;

    output.on("data", (chunk) => chunks.push(chunk));
    output.on("error", reject);
    output.on("end", () => {
      if (renderError) {
        reject(renderError);
        return;
      }

      resolve(Buffer.concat(chunks).toString("utf8"));
    });

    try {
      let pipe;
      const renderer = renderToPipeableStream(
        <StrictMode>
          <StaticRouter location={pathname}>
            <App />
          </StaticRouter>
        </StrictMode>,
        {
          onAllReady: () => pipe(output),
          onShellError: reject,
          onError: (error) => {
            renderError = renderError || error;
          },
        }
      );
      pipe = renderer.pipe;
    } catch (error) {
      reject(error);
    }
  });
}
