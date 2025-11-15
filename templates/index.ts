import { VUE_TEMPLATE } from "./vue";
import { TESTS_TEMPLATE } from "./tests";
import { REACT_TEMPLATE } from "./react";
import { SVELTE_TEMPLATE } from "./svelte";
import { VANILLA_TEMPLATE } from "./vanilla";
import { VANILLA_TYPESCRIPT_TEMPLATE } from "./vanilla-typescript";
import { TEST_TYPESCRIPT_TEMPLATE } from "./tests-ts";
import { STATIC_TEMPLATE } from "./static";

export const TEMPLATES = {
  vue: VUE_TEMPLATE,
  react: REACT_TEMPLATE,
  svelte: SVELTE_TEMPLATE,
  vanilla: VANILLA_TEMPLATE,
  javascript: TESTS_TEMPLATE,
  "tests-ts": TEST_TYPESCRIPT_TEMPLATE,
  "vanilla-typescript": VANILLA_TYPESCRIPT_TEMPLATE,
  static: STATIC_TEMPLATE,
};
