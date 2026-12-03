# GoogleButton

GoogleButton is the only way to sign in (US-19). It opens Google's own window; KMS never asks for a password. `state="pending"` disables it and reads «Открываем окно Google…» while that window is open, so a second click cannot start a second sign-in. Use it full width inside `AuthCard`.

The app can use buttonRef to return focus when the sign-in window closes or fails. The pending button stays focusable and ignores activation.
