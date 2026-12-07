import Link from "next/link";
import type { ArticleContent } from "@/components/guides/Article";
import GuideTable from "@/components/guides/GuideTable";
import ReferenceKeyboard from "@/components/guides/ReferenceKeyboard";
import { sources } from "./sources";

const content: ArticleContent = {
  related: ["french-keyboard-layout", "how-to-type-square-brackets", "how-to-type-at-sign"],
  introduction: <p>Open a blank document, turn Caps Lock off and press the key immediately left of 1. On a Windows French keyboard, <strong>² points to Legacy AZERTY</strong> and <strong>@ points to Standard AZERTY</strong>. Both layouts start with A Z E R T Y. The number row tells them apart.</p>,
  sections: [
    { id: "check", title: "Three keys to tell Legacy and Standard apart", body: <>
      <GuideTable compact caption="Press each key once, without Shift or AltGr." headings={["Position", "Legacy", "Standard"]} rows={[
        ["Immediately left of 1", "²", "@"],
        ["The 1 key", "&", "à"],
        ["The 3 key", '"', "è"],
      ]} />
      <p>If all three characters match one column, the active input behaves like that layout. If the results differ, press <kbd>Windows</kbd> + <kbd>Space</kbd> and read the selected keyboard name. Printed keycaps can still show the layout the keyboard shipped with.</p>
    </> },
    { id: "diagrams", title: "Compare the two French keyboards", body: <>
      <div className="azerty-comparison">
        <div><h3>Legacy AZERTY</h3><ReferenceKeyboard layout="fr" /></div>
        <div><h3>Standard AZERTY</h3><ReferenceKeyboard layout="frStandard" /></div>
      </div>
      <p>Look at 5 and 6. Standard puts the opening and closing parentheses beside each other. On Legacy, the closing parenthesis is beyond 0. Both layouts use Shift for the digits. Microsoft’s <a href={sources.frenchLayout.url}>Legacy keyboard</a> and <a href={sources.frenchStandard.url}>Standard keyboard</a> also show the AltGr layers.</p>
    </> },
    { id: "symbols", title: "Where did @, brackets and accented letters go?", body: <>
      <GuideTable compact caption="Shortcuts on the two Windows input layouts" headings={["Character", "Legacy", "Standard"]} rows={[
        ["@", "AltGr + 0", "Key left of 1"],
        ["[", "AltGr + 5", "AltGr + 5"],
        ["]", "AltGr + the ) key to the right of 0", "AltGr + 6"],
        ["ê", "Press the circumflex key, release it, then press E", "Press the 4 key without Shift"],
      ]} />
      <p>Standard also makes French quotation marks available directly on the number row: press 9 for « and 0 for ». To type the digits themselves, hold Shift. See <a href="https://learn.microsoft.com/en-us/globalization/keyboards/azerty_english">Microsoft’s guide to Standard AZERTY</a> for ligatures, capitals and other combinations.</p>
    </> },
    { id: "settings", title: "Choose the matching layout in Windows", body: <>
      <p>Windows 11 introduced French (Standard, AZERTY) in version 24H2. Under <strong>Settings → Time &amp; language → Language &amp; region</strong>, open the language’s options and look under <strong>Keyboards</strong>. Add the layout you want, switch to it with Windows + Space, then repeat the three-key check. <a href={sources.windows.url}>Windows keyboard settings</a></p>
      <p>If you are following a shortcut written for an older French PC keyboard, the <Link href="/learn/french-keyboard-layout">Legacy AZERTY guide</Link> has the traditional key positions. On a Mac, open <a href={sources.apple.url}>Keyboard Viewer</a> to see the symbols for your selected Apple input source.</p>
    </> },
  ],
};

export default content;
