import { it, expect } from "vitest";
import { schema } from "../../src/types/resume";
import { sections } from "../../src/lib/sections";
const personal = {
  name: "Test User",
  role: "Developer",
  summary: "Introduction",
};
it("hides optional data including empty groups", () => {
  expect(
    sections(schema.parse({ personal, skills: { Databases: [] } })),
  ).toEqual([]);
});
it("requires a meaningful introduction", () =>
  expect(
    schema.safeParse({ personal: { ...personal, name: " " } }).success,
  ).toBe(false));
it.each([
  "javascript:alert(1)",
  "http://example.com",
  "https://user:pw@example.com",
])("rejects %s", (url) =>
  expect(
    schema.safeParse({
      personal,
      contact: { socials: [{ label: "Link", url }] },
    }).success,
  ).toBe(false),
);
it("shows supplied records in resume order", () => {
  expect(
    sections(
      schema.parse({
        personal,
        education: [{ institution: "School", degree: "Degree" }],
        experience: [{ company: "Company", title: "Role", duration: "Dates" }],
        languages: ["English"],
      }),
    ),
  ).toEqual(["Experience", "Education", "Languages"]);
});
