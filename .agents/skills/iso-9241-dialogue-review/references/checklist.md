# Acceptance Checklist for GOST R ISO 9241-110-2016

This checklist contains 57 criteria from subclauses 4.3–4.9, adapted for UX review. The knowledge management system examples illustrate observable behavior. Other solutions are possible.

## Applicability and Trade-offs

- **4.1.** Identify the users, their tasks, working conditions, and expected outcomes. Consider all seven principles and select the recommendations that apply to the affected scenario.
- **4.2.** If principles overlap or conflict, justify the decision in light of the organization's goals, user needs, the nature of the task, and available resources. Priorities depend on the context.

## 4.3 Suitability for the Task

- **4.3.1 Task completion.** The user receives clear confirmation that the task succeeded and understands the required inputs and expected outcome.
  - *Example.* Creating, importing, or saving a document ends with confirmation of what actually happened.
- **4.3.2 Relevant information.** The interface shows the information needed to carry out the task and provides additional details on demand.
  - *Example.* The editor keeps metadata unrelated to the current task out of the working view.
- **4.3.3 Formats suited to the task.** Input and output formats suit the task, including the required precision and data representation.
  - *Example.* Dates, numbers, links, and text have suitable input fields and display formats.
- **4.3.4 Typical defaults.** The system supplies the settings normally used for the task when those settings are known.
  - *Example.* The system creates a new document in the current section with a suitable default template.
- **4.3.5 Necessary steps.** Each step serves the task. The system automates actions where practical and provides shortcuts for repeated operations.
  - *Example.* Users can create a quick note without choosing every property.
- **4.3.6 Compatibility with source documents.** When a task relies on documents from a specific source, the interface supports the document characteristics that matter to the task.
  - *Example.* When importing Markdown, check that headings, lists, and links needed for later work are preserved.
- **4.3.7 Suitable input and output methods.** The available means of providing input and receiving output suit the task.
  - *Example.* Users can type with a keyboard, add attachments using a suitable method, and read or export documents in a supported format.

## 4.4 Self-Descriptiveness

- **4.4.1 Information that helps complete the dialogue.** Each step shows the instructions, status, and feedback needed to finish the task.
  - *Example.* The import wizard shows what it has processed and what the user needs to do next.
- **4.4.2 Self-explanatory interface.** Users can complete routine tasks without repeatedly consulting external documentation.
  - *Example.* Command names and contextual hints help users find how to create a link or page.
- **4.4.3 Awareness of state changes.** Users can tell when the system is waiting for input, what is changing, and which steps remain in a multi-step dialogue.
  - *Example.* The interface shows when it is waiting for a file selection, which import stage is active, and the current sync status.
- **4.4.4 Expected input format.** When the system requests data, users know the accepted format before entering it.
  - *Example.* A date or formula field shows the expected format and provides an example when needed.
- **4.4.5 Understandable interactions.** The purpose of interface elements and available actions is clear in the context of the task.
  - *Example.* Icons whose meaning may be unclear have descriptive labels or tooltips.
- **4.4.6 Formats and units of measure.** The interactive system identifies the formats and units it uses.
  - *Example.* Attachment sizes include units, and date filters indicate the date format.

## 4.5 Conformity with User Expectations

- **4.5.1 Familiar terminology.** Names for objects and actions match the language and knowledge of the target users.
  - *Example.* The interface uses familiar terms such as document, link, tag, and property. Internal identifiers stay out of user-facing labels.
- **4.5.2 Prompt feedback.** The system communicates the result of an action promptly in a form users can readily understand.
  - *Example.* Moving a page immediately updates the page tree so users can see where it went.
- **4.5.3 Notice of unexpected response times.** The system informs users when its response time differs substantially from what they expect.
  - *Example.* If reindexing takes much longer than expected, the system shows its status. If an operation finishes unexpectedly quickly, the system clearly signals completion.
- **4.5.4 Familiar data structures.** Data organization and presentation match models familiar to users.
  - *Example.* Nested documents appear in a tree, and properties appear in recognizable fields or a table.
- **4.5.5 Cultural and linguistic conventions.** Formats and reading direction follow the audience's language and cultural conventions.
  - *Example.* Dates, numbers, and text direction match the supported locale.
- **4.5.6 Appropriate form and level of feedback.** The form and detail of messages suit user needs and task complexity.
  - *Example.* A routine save shows a quiet status indicator. A sync conflict gets a detailed explanation.
- **4.5.7 Consistency across similar dialogues.** Similar tasks use consistent action sequences and layouts that fit the tasks.
  - *Example.* Creating, renaming, and deleting entities use consistent menus, labels, and control placement.
- **4.5.8 Predictable placement and readiness for input.** When input is required, the field appears where users expect it and is ready to accept input.
  - *Example.* Opening the command palette puts focus in the search field.
- **4.5.9 Objective and constructive messages.** Messages state what happened and what to do next in neutral, factual language.
  - *Example.* A validation message explains the accepted format and how to correct the value.

## 4.6 Suitability for Learning

- **4.6.1 Access to basic concepts.** Users can find the rules and concepts they need to understand how the system works.
  - *Example.* The help explains pages, blocks, tags, and relations and how they differ.
- **4.6.2 Support for relearning.** Users can get help with procedures they rarely use or have forgotten.
  - *Example.* Export, import, and recovery wizards still provide built-in explanations on later use.
- **4.6.3 Support for getting started.** Help is available during first use and accommodates different learning needs.
  - *Example.* Users can access contextual tips, examples, and a short editor walkthrough as needed.
- **4.6.4 Understanding how the system works.** Explanations and feedback show how actions produce results in ways that serve beginners and experienced users.
  - *Example.* When users add a two-way link, they can see why it appears in the backlinks panel.
- **4.6.5 Learning from results.** Intermediate and final results of successful actions provide enough information for users to learn independently.
  - *Example.* A filter preview and the resulting view show how a condition changes which records appear.
- **4.6.6 Safe exploration.** When it suits the task and learning goals, users can try actions without adverse effects.
  - *Example.* A sandbox, test page, or reversible preview of a bulk operation provides a way to experiment safely.
- **4.6.7 Low learning effort.** Users can complete basic tasks with minimal learning and input. Further information is available on demand.
  - *Example.* Users can create their first note without configuring types, properties, or a workspace first.

## 4.7 Controllability

- **4.7.1 Control of pace.** Users set the pace of interaction within justified task or policy limits.
  - *Example.* A draft remains available after a pause. If an automatic timeout is necessary, any loss of work is explained.
- **4.7.2 Choice of how to proceed.** Users can choose an appropriate next action from the options that fit the task.
  - *Example.* During import, users can choose a destination or cancel the operation.
- **4.7.3 Resuming interrupted work.** When the task permits it, users can decide where to resume an interrupted dialogue.
  - *Example.* On returning to an unfinished import, users can continue from the saved step or return to source selection.
- **4.7.4 Undoing the last action.** Where the operation is reversible and the context permits it, users can undo at least the most recent step.
  - *Example.* Users can undo a block deletion, text edit, or page move where supported.
- **4.7.5 Managing large volumes of data.** Users can control how large volumes of data are loaded and viewed.
  - *Example.* Search and collections provide appropriate filters, ranges, or progressive loading.
- **4.7.6 Accessible input and output devices.** Users can interact using the accessible input and output devices needed for the task.
  - *Example.* Core commands work with a mouse and keyboard, and supported scenarios account for assistive technology.
- **4.7.7 Changeable defaults.** Users can change defaults where the task allows them to vary.
  - *Example.* Users can change the template for new pages or the preferred collection view.
- **4.7.8 Access to original data.** Original data remains available after changes if the task requires it.
  - *Example.* Version history or a change log provides access to previous document content.

## 4.8 Error Tolerance

- **4.8.1 Prevention and detection of input errors.** The interface helps prevent or detect incorrect and incomplete input.
  - *Example.* Required properties are marked, and invalid values are highlighted with an explanation.
- **4.8.2 Prevention of failures and undefined states.** The system prevents actions that would cause a failure or leave it in an undefined state.
  - *Example.* The system blocks moving a page under one of its descendants and prevents unintended duplicates when a request is retried.
- **4.8.3 Explanation of the cause of an error.** After an error, users can understand what caused it, to the extent known by the system, and what may resolve it.
  - *Example.* A save failure message distinguishes missing permissions, a lost connection, and a data conflict.
- **4.8.4 Active help with corrections.** For common errors, the system helps users take corrective action.
  - *Example.* Focus or a link takes users to the field with the error, and the system suggests valid values.
- **4.8.5 Notice and undo for automatic corrections.** When the system corrects an error automatically, it informs users and lets them undo the correction.
  - *Example.* Users can see and undo an automatic text replacement or value correction.
- **4.8.6 Deferring optional corrections.** Users can continue working when a noncritical error can be corrected later.
  - *Example.* Users can edit the other fields when an optional property is invalid, and the rules for saving remain clear.
- **4.8.7 Error details on request.** Where possible, users can access further information about the cause of an error and ways to resolve it.
  - *Example.* A brief import failure message links to a report listing the affected files.
- **4.8.8 Validation before acceptance.** The system checks that data is valid and permissible before accepting it.
  - *Example.* Before saving a relation, the system checks that the link is permitted and that required properties are present.
- **4.8.9 Minimal effort to correct errors.** Users can correct an error in as few steps as possible and retain valid input.
  - *Example.* When a form fails validation, it preserves entered values and lets users correct the field in place.
- **4.8.10 Warning and confirmation for adverse effects.** Before an action with potentially adverse effects, the system warns users, explains the consequences, and asks for confirmation.
  - *Example.* Before permanently deleting a database or overwriting records in bulk, the system shows the affected objects and consequences.

## 4.9 Suitability for Individualization

- **4.9.1 Accommodation of user differences.** The interface accounts for relevant differences in language, experience, perception, and abilities among target users.
  - *Example.* Accessible navigation, clear labels, and reading settings accommodate differences in skills and perception.
- **4.9.2 Alternative forms of presentation.** Users can choose alternative ways to access information when adapting the system to their needs.
  - *Example.* Assistive technology can read documents, and alternative data views are available where appropriate.
- **4.9.3 Adjustable level of explanation.** The amount of help and explanation suits the user's level of knowledge.
  - *Example.* Users can disable introductory hints and still access detailed help on demand.
- **4.9.4 User-defined vocabulary.** Users can add their own names for objects and actions when needed.
  - *Example.* Where the workflow calls for it, users can name entity types and properties or define supported command aliases.
- **4.9.5 Adjustable speed of dynamic interaction.** When needed, users can adjust the speed of dynamic input and output within safe limits.
  - *Example.* Where relevant, users can reduce or disable animations or adjust graph zoom sensitivity.
- **4.9.6 Choice of dialogue procedures.** Where needed, users have different ways to achieve the same goal.
  - *Example.* Users can create a relation by searching for an entity or inserting a link directly in the editor.
- **4.9.7 Choice of interaction level and method.** Available interaction methods accommodate user needs.
  - *Example.* Users can save or open a document through suitable menus, the command palette, or keyboard shortcuts.
- **4.9.8 Configurable formats and presentation.** Users can choose suitable forms of input and output within ergonomic limits.
  - *Example.* Where the scenario supports it, users can adjust text size, theme, date format, and collection view.
- **4.9.9 Customizable dialogue elements and functions.** Where needed, users can add, rearrange, or reconfigure interaction elements.
  - *Example.* Users can arrange panels, pin useful views, or customize supported keyboard shortcuts.
- **4.9.10 Reversible personalization.** Users can undo changes to settings and return to the original configuration.
  - *Example.* Users can reset the theme, keyboard shortcuts, or panel layout to their defaults.

## Source

GOST R ISO 9241-110-2016, section 4. Section 5 gives examples of applying the recommendations in analysis, design, and evaluation. This checklist supports product review within the agreed scope. A formal conformity claim requires a separate assessment.

[Rosstandart catalog entry](https://protect.gost.ru/gost/details/ec5a6412-4a7e-42e1-a3f7-9cd8f6745308) · [Full text of the standard](https://meganorm.ru/Data2/1/4293750/4293750546.pdf)
