import { FileSystemSkillProvider } from "@deepseek-ai/dsh-skill-filesystem";

export const name = "dsh-brag";
export const inject = ["skills"];

// Registers the skill folders of the brag repo (brag/, brag-slim/) with the
// Harness skill provider. Each folder holds a SKILL.md, which is the layout DSH loads.
export function apply(ctx, config) {
  const skillDir = (config.skillDir ?? "").trim();
  if (!skillDir) throw new Error("dsh-brag: skillDir is required");
  ctx.skills.registerProvider(
    (control) =>
      new FileSystemSkillProvider(ctx, control, {
        providerName: "dsh-brag",
        includeDefaultRoots: false,
        customSkillDirs: [skillDir],
        watch: false,
      }),
  );
}
