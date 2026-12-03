# AuthCard

AuthCard holds every screen a person sees outside a workspace: sign-in, an invitation, lost access, and their failures. One card, one decision. The title says what happened or what to do; `details` names the facts the decision rests on (workspace, who invited, the access level); `account` shows who is signed in with «Сменить аккаунт», so an invitation is never accepted by the wrong account. Actions stack full width, the main one first. `tone="warning"` colors only the icon. Never put workspace content, page titles, or member lists here for a person who has no access.

Pass onSwitchAccount to start the app’s account switch from the account area.
