chrome.storage.sync.get(["enabled"], (result) => {
  if (result.enabled === false) return;

  main();
});

function main() {
  console.log("i have a dih :)")
  alert("appleeverything is now apple-ing the website pictures :D")
  if (window.__photoLinkPatchInjected) return;
  window.__photoLinkPatchInjected = true;

  const replacementUrl =
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_f1yvHNSxLLulz3xFngODhyFYKl4g_AMa_A_5nv6kHQ&s=10";

  const patchImage = (image) => {
    if (image.src !== replacementUrl) {
      image.src = replacementUrl;
    }

    image.removeAttribute("srcset");
  };

  const patchElement = (element) => {
    if (element instanceof HTMLImageElement) {
      patchImage(element);
    }

    if (element instanceof HTMLSourceElement) {
      element.removeAttribute("srcset");
    }

    if (element instanceof HTMLElement) {
      const bg = element.style.backgroundImage;

      if (bg && bg.includes("url(")) {
        element.style.backgroundImage = `url("${replacementUrl}")`;
      }
    }

    element.querySelectorAll?.("img").forEach(patchImage);

    element
      .querySelectorAll?.("source")
      .forEach((source) => source.removeAttribute("srcset"));
  };

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === "attributes") {
        patchElement(mutation.target);
      }

      mutation.addedNodes.forEach((node) => {
        if (node instanceof Element) {
          patchElement(node);
        }
      });
    });
  });

  patchElement(document.documentElement);

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src", "srcset", "style"]
  });
}
