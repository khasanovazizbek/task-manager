
import { test } from "node:test";
import assert from "node:assert";
import { addTask } from "./app.js";

test("Task should be added", () => {
    const result = addTask([], "Learn SQL");

    assert.deepStrictEqual(result, ["Learn SQL"]);
});

test("Empty task should not be added", () => {
    const result = addTask([], "");

    assert.deepStrictEqual(result, []);
});

test("Multiple tasks should be added", () => {
    const result = addTask(["Learn SQL"], "Learn Python");

    assert.deepStrictEqual(result, ["Learn SQL", "Learn Python"]);
});
