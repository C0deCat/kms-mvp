# Field

Field is a labelled form control: a select, a text, number, search, email, or password input, or a textarea, styled with tokens. The label stays the control's accessible name even when `hideLabel` hides it, for example in a table row. `hint` describes the value; `error` replaces it, turns the border to `--danger`, and is announced as an alert. Keep the entered value when showing an error. `inline` puts a `suffix` such as «из 384» next to a short control. `kind="file"` shows a «Выбрать файл» button with the chosen file's name or «Файл не выбран»; the label, button and status form the input's accessible name and description. Use `Select` for property values, not for form choices. File fields accept `multiple` for batch selection. `onChange` receives the native change event.

Use autoFocus when switching to a newly opened input, such as the manual model ID.
