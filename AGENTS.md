# Project Guidance

- Keep the selected language in shared shell state and translate each page through one shared locale dictionary so language changes stay consistent across navigation.
- Use Lovable Cloud Auth for accounts and keep farmer details in per-user, row-protected profile records so account identity and editable profile data stay separate.
- Keep sign-in and registration in one public auth route so visitors can switch flows without losing the requested destination.