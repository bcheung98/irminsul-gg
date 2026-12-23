import { SkillKeyword } from "@/types/skill";

export const skillKeywords: SkillKeyword[] = [
    {
        tag: "action advanced",
        name: "Action Advance",
        description:
            "Reduces the target's waiting interval before the next action.",
    },
    {
        tag: "action delayed",
        name: "Action Delayed",
        description:
            "Increases the target's waiting interval before the next action.",
    },
    {
        tag: "additional dmg",
        name: "Additional DMG",
        description:
            "Causes the target being hit to take extra DMG, which is not considered an attack.",
    },
    {
        tag: "aha",
        name: "Aha",
        description:
            'When taking action, triggers an Aha Instant and causes units capable of using Elation Skills to each use their Elation Skill 1 time. If there are no units capable of using Elation Skills when Aha takes action, Aha will use "Let There Be Laughter."<br />The Aha Instant lasts until the final Elation Skill finishes this time.<br />When the Aha Instant ends, participating characters gain the "Certified Banger" state for the Punchline points taken into account this time, lasting for 2 turns. After Aha takes action, all Punchlines will be consumed.',
    },
    {
        tag: "assist skill",
        name: "Assist Skill",
        description:
            "An extra ability that can be granted to an ally target. Using an Assist Skill will also consume the current action turn.",
    },
    {
        tag: "backup",
        name: "Backup",
        description:
            "Enemies cannot actively target backup units. Allies' Blast-type abilities cannot Blast to backup units.",
    },
    {
        tag: "base chance",
        name: "Base Chance",
        description:
            "The base chance of applying debuffs to targets hit.<br />The final probability is affected by the attacker's Effect Hit Rate and enemy targets' Effect RES.",
    },
    {
        tag: "base res",
        name: "Base RES",
        description:
            "The fixed DMG Type RES a target has when entering combat. Under normal circumstances, it cannot be modified.",
    },
    {
        tag: "break dmg",
        name: "Break DMG",
        description:
            "Break DMG increases with higher Break Effect, higher target max Toughness, and higher character levels.<br />Break DMG cannot CRIT hit and is not affected by DMG Boost effects.",
    },
    {
        tag: "buff",
        name: "Buff",
        description:
            "Can buff combat ability for a period of time, which can be dispelled unless otherwise specified.",
    },
    {
        tag: "certified banger",
        name: "Certified Banger",
        description:
            'Characters participating in the Aha Instant obtain the "Certified Banger" state, and Punchline from the current Aha Instant are taken into account for this state, lasting for 2 turns. Ability effects and Elation DMG produced by the "Certified Banger" state are calculated based on the Punchline points taken into account.<br />Punchlines taken into account for multiple "Certified Banger" states are combined for calculation.<br />The duration of each "Certified Banger" state is calculated independently.',
    },
    {
        tag: "continuous effect",
        name: "Continuous Effect",
        description: "Includes buffs, debuffs, and other effects.",
    },
    {
        tag: "counter",
        name: "Counter",
        description:
            "An effect that automatically triggers when the target is attacked, which unleashes an extra attack on the attacker.<br />Counter is also considered a follow-up attack.",
    },
    {
        tag: "crowd control debuff",
        name: "Crowd Control debuff",
        description:
            "Freeze, Entanglement, Imprisonment, Dominance, Outrage, Strong Reverberation, Alien Dream, Snarelock, Terrified, Action Lock, Happiness Puppet, Grudge Ablaze, Paralysis.",
    },
    {
        tag: "debuff",
        name: "Debuff",
        description:
            "Debuffs are negative status effects that render units weaker. Unless otherwise specified, debuffs can be dispelled.",
    },
    {
        tag: "departed",
        name: "Departed",
        description:
            "Ally units in the Departed state cannot be designated as ability targets and will not appear in the Action Order.",
    },
    {
        tag: "distribute",
        name: "Distribute",
        description:
            "Before DMG is calculated, distribute a part of the attacking unit's DMG to another target (or multiple other targets), with the target hit by the attack taking the rest of the DMG. DMG distributed to other targets cannot be distributed again.",
    },
    {
        tag: "downed state",
        name: "Downed State",
        description:
            "An ally will be incapacitated once their HP is reduced to 0.",
    },
    {
        tag: "effect hit rate",
        name: "Effect Hit Rate",
        description:
            "Effect Hit Rate increases the chance of applying debuffs to enemy targets.<br />A higher Effect Hit Rate will result in higher chances of successfully applying a debuff.",
    },
    {
        tag: "elation dmg",
        name: "Elation DMG",
        description:
            "The more Punchline points taken into account, the higher the Elation and Character Level, and thus higher the Elation DMG dealt.<br />Elation DMG is not affected by DMG Boost effects.",
    },
    {
        tag: "energy regen rate",
        name: "Energy Regeneration Rate",
        description:
            "Energy Regeneration Rate can boost the amount of Energy a character gains when performing actions such as using abilities, defeating enemies, or taking DMG.<br />A higher rate means faster Energy regeneration.<br />However, certain Energy-Regenerating effects won't be impacted by this rate.",
    },
    {
        tag: "extra turn",
        name: "Extra Turn",
        description:
            "Gain 1 extra turn that won't expend your remaining turns when taking action.<br />During this extra turn, no Ultimate can be used.",
    },
    {
        tag: "fixed chance",
        name: "Fixed Chance",
        description: "Fixed chance will not be affected by any factor.",
    },
    {
        tag: "follow up attack",
        name: "Follow-up ATK",
        description:
            "Unleashes an extra attack on the target. This effect is triggered automatically when requirements are met.",
    },
    {
        tag: "joint attack",
        name: "Joint ATK",
        description:
            "Multiple targets respectively use attacks on enemy targets in one action.",
    },
    {
        tag: "merrymaking",
        name: "Merrymaking",
        description:
            "A special effect that affects Elation DMG and can additionally boost Elation DMG dealt.",
    },
    {
        tag: "out of bounds",
        name: "Out-of-Bounds",
        description:
            "Neither allies nor enemies can actively select Out-of-Bounds units.",
    },
    {
        tag: "punchline",
        name: "Punchline",
        description:
            "Punchline is shared by the whole team. When dealing Elation DMG, the more Punchline taken into account, the higher the Elation DMG.",
    },
    {
        tag: "res pen",
        name: "RES PEN",
        description:
            "When dealing DMG, ignore a part of the enemy target's resistance to the corresponding damage type.",
    },
    {
        tag: "summon",
        name: "Summon Memosprite",
        description:
            "Summon the memosprite to the field. If the memosprite is already on the field, dispels all Crowd Control debuffs the memosprite is afflicted with.",
    },
    {
        tag: "super break dmg",
        name: "Super Break DMG",
        description:
            "Super Break DMG increases with higher Break Effect, higher Toughness Reduction of the attack, and higher character levels.<br />Super Break DMG cannot CRIT hit and is not affected by DMG Boost effects.",
    },
    {
        tag: "territory",
        name: "Territory",
        description:
            "Territory effects are unique in the battle. While it exists, other abilities with Territory effects cannot be used.",
    },
    {
        tag: "true dmg",
        name: "True DMG",
        description:
            "Non-Type DMG that is not affected by any effects. This DMG is not considered as using 1 attack.",
    },
    {
        tag: "weakness break state",
        name: "Weakness Break State",
        description:
            "When enemy targets' Toughness is reduced to 0, they will enter the Weakness Break State, which delays their actions.",
    },
    {
        tag: "elation ascension",
        name: '"Elation" Path Ascension',
        description:
            'While Aeon ★ Aha holds the "Faces of Elation" state, "Punchline" and "Certified Banger" get enhanced to "Bliss" and "Party Trick" respectively, and ally characters on the Path of Elation will activate their "Innate Trace" effects.',
    },
    {
        tag: "bliss",
        name: "Bliss",
        description:
            "Gaining Bliss is considered as gaining Punchline. At the end of the Aha Instant, a portion of the consumed value is regained as Bliss.",
    },
    {
        tag: "party trick",
        name: "Party Trick",
        description:
            'When gaining the "Party Trick" state, it is considered as gaining the "Certified Banger" state. The "Party Trick" value will affect the "Innate Trace" effects of Elation ally characters.',
    },
    {
        tag: "elation debt",
        name: "Elation Debt",
        description:
            "Elation Debt will claim part of Max HP. Any current HP within the claimed portion is lost immediately.",
    },
    {
        tag: "zoned in on zero",
        name: "Zoned In on Zero",
        description:
            'A special joint effect launched by Ellen and Astra Yao. Only triggers when both are on the same battlefield and able to take action.<br />When attacks triggered by "Zoned In on Zero" select a primary target, enemy targets in the "Bite Mark" state are prioritized.<br />Basic ATKs triggered by "Zoned In on Zero" do not recover Skill Points, and "Ice Sea Diving" triggered by "Zoned In on Zero" does not consume "Shark\'s Gotta Bite."',
    },
];
