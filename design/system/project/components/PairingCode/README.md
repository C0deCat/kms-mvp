# PairingCode

PairingCode connects the local helper to the account once (ADR 0030). It shows the steps, a single-use code in large monospace with «Скопировать», when the code expires, and «Новый код», which invalidates the old one. While it waits, it says so. `state="expired"` strikes the code through and makes «Новый код» the main action. `state="paired"` confirms with the device name. The screen reader name spells the code out character by character.

Live dialogs supply onCopy and onRenew. renewRef lets the dialog restore focus when a code expires.
