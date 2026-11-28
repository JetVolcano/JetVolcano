<script setup lang="ts">
import { counterStore } from "~/stores/games/counter";

useHead({ title: "Counting Game" });

const gameStorage = counterStore();
const toast = useToast();

interface Error {
  title: string;
  description: string;
}

let _ERRS: Array<Error> = [];

function applyErrors(ERRS: Array<Error>) {
  for (const ERR of ERRS) {
    toast.add({
      title: ERR.title,
      description: ERR.description,
      color: "error",
      icon: "lucide:x",
      duration: 2500,
      ui: {
        root: "dark:bg-slate-900 dark:border-2 dark:border-slate-800",
      },
    });
  }
  ERRS.length = 0;
}

const TOKENS: Record<string, string | RegExp> = {
  COUNT: /c/i,
  ADD: "+",
  SUB: "-",
  MUL: "*",
  DIV: "/",
  POW: "^",
  MOD: "%",
  OPENPAR: "(",
  CLOSEPAR: ")",
  NUMBER: /(?:\+*-*!*)*\d+(?:\.\d+)?/,
};

const OPS: Array<[string, number, string, string]> = [
  ["+", 0, "L", "+"],
  ["-", 0, "L", "-"],
  ["*", 1, "L", "*"],
  ["/", 1, "L", "/"],
  ["%", 1, "L", "%"],
  ["^", 2, "R", "**"],
];

function formatUnexpectedLiterals(literals: Array<string>): string {
  const ERRS = ["Unexpected literal(s): "];
  const STYLE = [...literals].includes('"') ? "'" : '"';
  if (literals.length > 1) {
    for (const literal of literals.splice(0, literals.length - 1)) {
      ERRS.push(`${STYLE}${literal}${STYLE}, `);
    }
    ERRS.push(`and ${STYLE}${literals[0]}${STYLE}`);
  } else {
    ERRS.push(`${STYLE}${literals[0]}${STYLE}`);
  }
  return ERRS.join("") + ".";
}

const Expects = new (class {
  NUMBER = class NumberType {
    constructor(char: string, expectsOnly: boolean = true) {
      const VALID_CHARS: RegExp = /[\d(!-+]/;
      if (!VALID_CHARS.test(char) && expectsOnly) {
        _ERRS.push({
          title: "Invalid number",
          description: `${char} is not a valid prefix or number.`,
        });
      }
    }
  };
  //NUMBER = /[\d(!]/;
  OPERATOR = /[+\-*/%]/;
})();

function cleanExpr(expr: string): Array<string> | number {
  if (expr == "") {
    return gameStorage.count;
  }
  if (+expr) {
    return +expr;
  }
  const ERRS: Array<string> = [];

  const CLEANED = (() => {
    const SPLIT: Array<string> = expr.split(/[\dcC().+\-/*%^!]/g).filter(Boolean);
    if (SPLIT.length) {
      ERRS.push(formatUnexpectedLiterals(SPLIT));
    }
    return expr
      .replaceAll(/[^\dcC().+\-/*%^!]/g, "")
      .replaceAll(/(\+-)+/g, "-")
      .replaceAll(/(-\+)+/g, "-")
      .replaceAll(/(--)+/g, "+")
      .replaceAll(/\++/g, "+")
      .replaceAll(/(!!!)+/g, "!")
      .replaceAll(/(!!)+/g, "!!");
  })();
  let expect = Expects.NUMBER;
  for (let char of CLEANED) {
  }

  if (ERRS.length) {
    for (const err of ERRS) {
      _ERRS.push({ title: "Parsing errors(s) occurred", description: err });
    }
    return gameStorage.count;
  }
  return gameStorage.count;
}

function evalExpr(expr: Array<string> | number): number {
  if (_ERRS.length) {
    applyErrors(_ERRS);
    return gameStorage.count;
  }
  if (typeof expr === "number") {
    return expr;
  }
  return 0;
}
</script>

<template>
  <UContainer class="flex flex-col h-[70dvh] content-center space-y-3 justify-center-safe">
    <UTheme
      :ui="{
        button: { base: 'transition delay-[5ms] hover:scale-[0.98] active:scale-[0.97] grow' },
      }"
    >
      <div class="flex flex-row space-x-5">
        <UButton @click="gameStorage.double" label="Double" />
        <UButton @click="gameStorage.decrement" label="Decrement" />
        <UButton @click="gameStorage.reset" label="Reset" />
        <UTooltip
          text="Set a custom mathematical expression that gets resolved to the counter, use the letter 'c' or 'C' to refer to the current count"
        >
          <UButton
            @click="gameStorage.customSetter(evalExpr, cleanExpr(gameStorage.ce))"
            class="grow-3"
          >
            <UInput
              icon="lucide:pi"
              class="transform"
              pointer-events-auto
              v-model="gameStorage.ce"
              @click.stop
              placeholder="Custom expression"
            />
          </UButton>
        </UTooltip>
      </div>
    </UTheme>
    <UButton
      @click="gameStorage.increment"
      class="shadow-2xl shadow-current transition delay-[5ms] hover:scale-[0.99] active:scale-[0.98] content-stretch"
      >{{ gameStorage.count }}</UButton
    >
  </UContainer>
</template>
