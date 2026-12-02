# SettingsWindow

SettingsWindow wraps Dialog with grouped section navigation. Pass sections with labels and destination items, active for the current item, and modal=false in an artboard. Use scrim=false for an in-flow preview. placement="top" opens the window at a fixed distance from the top instead of centred, so every board shows the same part of the page behind it. A section uses its own heading.

Set layout="phone" for a page. With no children it displays grouped links to sections. With children it renders only the active section. The phone bar owns the title and return link.

For the phone workbench, form config supplies labels, validation and the artboard destination. Valid workspace values remain in the current preview tab. No invitation email is sent from the artboards.
