import contextCursor from "../libs/context-cursor/index";
import { initAnimations } from "./animations";
import { initInteractions } from "./interactions";

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  contextCursor({
    radius: 20, //will change the radius/size of the cursor
  });
}

initInteractions();
initAnimations();
