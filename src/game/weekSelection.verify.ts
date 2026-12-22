import assert from "node:assert/strict";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { emptySave, STORAGE_KEY } from "./storage";
import { useGame, type Game } from "./useGame";
import { canSelectWeek } from "./weekSelection";

const week2Monday = new Date("2026-12-21T12:00:00Z");

class FakeNode {
  nodeName: string;
  nodeType: number;
  childNodes: FakeNode[] = [];
  parentNode: FakeNode | null = null;
  style: Record<string, string> = {};
  attributes: Record<string, string> = {};
  ownerDocument: FakeDocument | null = null;
  tagName?: string;
  nodeValue?: string;

  constructor(name: string) {
    this.nodeName = name;
    this.nodeType = name === "#text" ? 3 : name === "#comment" ? 8 : 1;
  }

  get firstChild() {
    return this.childNodes[0] ?? null;
  }

  get lastChild() {
    return this.childNodes[this.childNodes.length - 1] ?? null;
  }

  appendChild(child: FakeNode) {
    if (child.parentNode) child.parentNode.removeChild(child);
    child.parentNode = this;
    this.childNodes.push(child);
    return child;
  }

  removeChild(child: FakeNode) {
    this.childNodes = this.childNodes.filter((node) => node !== child);
    child.parentNode = null;
    return child;
  }

  insertBefore(child: FakeNode, ref: FakeNode | null) {
    if (child.parentNode) child.parentNode.removeChild(child);
    child.parentNode = this;
    const index = ref ? this.childNodes.indexOf(ref) : -1;
    if (index < 0) this.childNodes.push(child);
    else this.childNodes.splice(index, 0, child);
    return child;
  }

  setAttribute(key: string, value: string) {
    this.attributes[key] = String(value);
  }

  removeAttribute(key: string) {
    delete this.attributes[key];
  }

  addEventListener() {}
  removeEventListener() {}
}

class FakeIFrame extends FakeNode {}

type FakeDocument = {
  nodeType: number;
  createElement(name: string): FakeNode;
  createElementNS(ns: unknown, name: string): FakeNode;
  createTextNode(text: string): FakeNode;
  createComment(text: string): FakeNode;
  documentElement: FakeNode | null;
  body: FakeNode | null;
  defaultView: unknown;
  activeElement: FakeNode | null;
  addEventListener(): void;
  removeEventListener(): void;
};

function memoryStorage() {
  const data = new Map<string, string>();
  return {
    getItem(key: string) {
      return data.has(key) ? data.get(key)! : null;
    },
    setItem(key: string, value: string) {
      data.set(key, String(value));
    },
    removeItem(key: string) {
      data.delete(key);
    },
    clear() {
      data.clear();
    },
  };
}

function installDom(save = emptySave()) {
  const document: FakeDocument = {
    nodeType: 9,
    createElement(name: string) {
      const node =
        String(name).toLowerCase() === "iframe" ? new FakeIFrame("IFRAME") : new FakeNode(String(name).toUpperCase());
      node.ownerDocument = document;
      node.tagName = String(name).toUpperCase();
      return node;
    },
    createElementNS(_ns: unknown, name: string) {
      return this.createElement(name);
    },
    createTextNode(text: string) {
      const node = new FakeNode("#text");
      node.nodeValue = text;
      node.ownerDocument = document;
      return node;
    },
    createComment(text: string) {
      const node = new FakeNode("#comment");
      node.nodeValue = text;
      node.ownerDocument = document;
      return node;
    },
    documentElement: null,
    body: null,
    defaultView: null,
    activeElement: null,
    addEventListener() {},
    removeEventListener() {},
  };
  document.documentElement = document.createElement("html");
  document.body = document.createElement("body");
  document.documentElement.appendChild(document.body);
  document.activeElement = document.body;

  const storage = memoryStorage();
  storage.setItem(STORAGE_KEY, JSON.stringify(save));

  const windowObj = {
    document,
    navigator: globalThis.navigator,
    location: { search: "" },
    localStorage: storage,
    HTMLIFrameElement: FakeIFrame,
    HTMLElement: FakeNode,
    Node: FakeNode,
    addEventListener() {},
    removeEventListener() {},
    getComputedStyle() {
      return {};
    },
    getSelection() {
      return null;
    },
  };
  document.defaultView = windowObj;

  Object.defineProperty(globalThis, "window", { configurable: true, value: windowObj });
  Object.defineProperty(globalThis, "document", { configurable: true, value: document });
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: storage });
  Object.defineProperty(globalThis, "location", { configurable: true, value: windowObj.location });
  Object.defineProperty(globalThis, "HTMLElement", { configurable: true, value: FakeNode });
  Object.defineProperty(globalThis, "HTMLIFrameElement", { configurable: true, value: FakeIFrame });
  Object.defineProperty(globalThis, "Node", { configurable: true, value: FakeNode });

  return document;
}

async function flush() {
  await new Promise((resolve) => setTimeout(resolve, 40));
}

async function mountGame(now: Date): Promise<{ game: () => Game; unmount: () => void }> {
  const document = globalThis.document as unknown as FakeDocument;
  let game: Game | undefined;
  function Probe() {
    game = useGame(now);
    return createElement("div", null, game.week.id);
  }

  const container = document.createElement("div");
  document.body!.appendChild(container);
  const root = createRoot(container as unknown as Element);
  root.render(createElement(Probe));
  await flush();
  assert.ok(game, "useGame should render");
  return {
    game: () => game!,
    unmount: () => root.unmount(),
  };
}

async function checkArchiveWeekSelection() {
  const stored = emptySave();
  stored.introDismissed = true;
  stored.selectedWeekId = "v1";
  installDom(stored);

  const session = await mountGame(week2Monday);
  assert.equal(session.game().liveWeek.id, "v2");
  assert.equal(session.game().save.selectedWeekId, "v1");
  assert.equal(
    session.game().week.id,
    "v2",
    "initial load with an untouched older selectedWeekId should start on liveWeek",
  );

  session.game().selectWeek("v1");
  await flush();
  assert.equal(session.game().save.selectedWeekId, "v1");
  assert.equal(
    session.game().week.id,
    "v1",
    "selecting an unlocked untouched earlier week should switch week.id",
  );

  session.game().selectWeek("v3");
  await flush();
  assert.equal(session.game().save.selectedWeekId, "v1", "locked future weeks stay blocked when preview is off");
  assert.equal(session.game().week.id, "v1");
  assert.equal(canSelectWeek("v3", false, week2Monday), false);
  assert.equal(session.game().weekUnlocked("v3"), false);
  assert.equal(session.game().weekUnlocked("v1"), true);

  session.unmount();
}

await checkArchiveWeekSelection();
console.log("Veckoval i arkivet gick igenom.");
