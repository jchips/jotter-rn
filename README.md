# Jotter

<center>
  <img src='./assets/imgs/jotter-circle.png#jotter' alt='Jotter logo' height='50px' width='50px'/>
</center>

Tired of searching for the perfect tool to easily organize your thoughts and ideas? Say hello to **Jotter**, the intuitive note-taking app that combines the simplicity of Markdown with the power of organization. **All notes are encrypted** with server-side encryption.

Try **Jotter** today!

TLDR: Jotter is a mobile app for Android designed for note-taking with Markdown.

[View the web version of the app here!](https://github.com/jchips/jotter)

[View the Jotter backend code here!](https://github.com/jchips/jotter-api)

## Creator & developer: jrotech

## Version: 1.4.3

## Architecture

- Built with React Native Expo & Redux
- Languages used: JavaScript
- Backend uses Nodejs, Express, MySQL, Sequelize, Bcrypt, Base-64, and Jsonwebtoken

## Included Markdown features

- Headers
- Paragraphs
- Bold, Italics, Strikethrough
- Ordered and unordered lists
- Checkboxes
- Links
- Dividers
- Blockquotes
- Inline code
- Code blocks
- Tables
- Images
- Typographic replacements (not supported on web)

## Screenshots

![Jotter note](https://iili.io/3hCwj1f.jpg)
![Jotter editor light](https://iili.io/3hC7JN2.jpg)
![Jotter editor](https://iili.io/3hC7qKu.jpg)
![Jotter dashboard](https://iili.io/3hC5gcJ.jpg)
![Jotter login](https://iili.io/3hC5bFs.jpg)
![Jotter settings](https://iili.io/3hCtjte.jpg)
![Jotter account](https://iili.io/3hC5X8x.jpg)

## Run code

Development

1. Ensure server and db are running for hosting locally.
2. Ensure the `API_URL` in the `.env` matches your **computer IP address** and is using the right port (3001).
   - Might have to do next step (below) to check the computer IP address that Expo Go Metro is using.
3. Run `npx expo start -c` in terminal.
4. Scan QR with Expo Go mobile app.

## Changelog

- **1.4.4** (2026-12-14, 4:45pm) - Added parse.js, updated packages, removed the `FadeInDown` animation for the Editor.
- **1.4.3** (2026-11-22, 4:30pm) - Added a button to copy note markdown text to device clipboard.
- **1.4.2** (2026-11-21, 11:10pm) - Added a button for users to show/hide password when using auth forms.
- **1.4.1** (2026-09-09, 12:00pm) - Added simple animations to make app feel smoother.
- **1.4.0** (2026-05-23, 12:30am) - Added option to changed saved indicator color to red, added a 'jotter example' note to all users accounts when they first sign up, nested formatting is now available for notes (ex: bold _and_ italic text), offwhite app background instead of #fff.
- **1.3.10** (2026-05-18, 7:20pm) - Improved auth, auto log user out if their token is expired (10 days).
- **1.3.9** (2025-12-19, 7:00pm) - New logo.
- **1.3.8** (2025-12-15, 4:25pm) - Minor improvements.
- **1.3.7** (2025-11-23, 1:30am) - Added recent notes feature in the drawer, improved navigation through folders.
- **1.3.6** (2025-11-16, 11:55am) - Improved error handling, fixed 'moving to home folder' bug.
- **1.3.5** (2025-11-09, 9:20pm) - Fixed bug where sort does not execute immediately.
- **1.3.4** (2025-11-08, 12:55am) - Caches data to improve app performance.
- **1.3.3** (2025-11-07, 12:55am) - Fixed breadcrumbs bug, fixed keyboard covering up inputs on auth page bug (expo 54 bug).
- **1.3.2** (2025-10-19, 10:25pm) - Fixed bullet point bug where cursor displays before bullet (expo 54 bug).
- **1.3.1** (2025-10-15, 10:40pm) - Fixed text flickering bug when creating newlines (expo 54 bug).
- **1.3.0** (2025-10-12, 12:20pm) - Bug fixes and improved security. Server-side encryption for all notes and folders.
- **1.2.8** (2025-08-31, 10:35pm) - Updated dependencies.
- **1.2.7** (2025-05-25, 4:10pm) - Bug fix.
- **1.2.6** (2025-05-02, 11:00pm) - Added 'not saved' indicator in note editor.
- **1.2.5** (2025-04-27, 6:00pm) - Users can update their email and/or password, minor ui improvements.
- **1.2.4** (2025-04-10, 9:30pm) - Bug fixes.
- **1.2.3** (2025-04-09, 2:05pm) - Added dark mode theme.
- **1.2.2** (2025-04-05, 5:05pm) - Added details for folders.
- **1.2.1** (2025-04-01, 6:40pm) - Added settings options to hide word count and editor preview, improved animations, improved device scaling.
- **1.2.0** (2025-03-01, 1:15pm) - Persist user while logged in when app is closed.
- **1.1.9** (2025-02-27, 10:17pm) - Improved device scaling.
- **1.1.8** (2025-01-31, 3:05pm) - User can change grid size of folders and notes.
- **1.1.7** (2025-01-23, 8:10pm) - Edit button fades out--double tap to reappear, improved editor.
- **1.1.6** (2025-01-21, 10:46pm) - Added note/folder sort.
- **1.1.5** (2025-01-12, 5:58pm) - Fixed bug where numbers in lists were not showing up.
- **1.1.4** (2025-01-12, 12:58am) - Added 'view details' option for notes, improved device scaling.
- **1.1.3** (2025-01-11, 10:19pm) - Support for nested bullets, fixed bullet point cropped bug.
- **1.1.2** (2025-01-11, 3:24am) - Changed font, minor design improvements.
- **1.1.1** (2025-01-10, 10:29pm) - Fixed bug where checkboxes removed styling from list items.
- **1.1.0** (2025-01-10, 4:05pm) - Added support for markdown checkboxes.
- **1.0.0** (2025-01-06, 2:35am) - Users can create an account, improved editor, design improvements.
- **0.0.7** (2025-01-05, 11:16pm) - Users can delete notes and folders.
- **0.0.6** (2025-01-05, 6:23am) - Added undo/redo functionality in editor, fixed editor bug when creating lists.
- **0.0.5** (2025-01-04, 5:13am) - Improved editor, added breadcrumbs to drawer.
- **0.0.4** (2025-01-03, 9:33pm) - Users can move notes and folders into other folders.
- **0.0.3** (2025-01-02, 2:38pm) - Users can create notes and folders, added preview toggle.
- **0.0.2** (2025-01-01, 11:11pm) - Users can view and edit notes.
- **0.0.1** (2024-12-28, 9:48pm) - Working auth.

## Resources

- [React Navigation](https://reactnavigation.org/)
- [React hook form](https://react-hook-form.com/)
- [react-native-reanimated](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/getting-started)
- [react-native-markdown-display](https://github.com/iamacup/react-native-markdown-display/tree/master)
- [tanstack/react-query](https://tanstack.com/query/latest)
- [react-native-popover-view](https://www.npmjs.com/package/react-native-popover-view)
- [react-native-select-dropdown](https://github.com/AdelRedaa97/react-native-select-dropdown?tab=readme-ov-file)
- [react-native-fadeview-wrapper](https://github.com/aliunco/react-native-fadeview)
- [jwt-decode](https://www.npmjs.com/package/jwt-decode)
- [Scaling by Soluto](https://medium.com/soluto-engineering/size-matters-5aeeb462900a)
- [icons8](https://icons8.com/)
- ['Inter' font by Rasmus Andersson](https://github.com/rsms/inter)
- ['RobotoMono' Google font by Christian Robertson](https://fonts.google.com/specimen/Roboto+Mono)

## License

This project is licensed under the GNU General Public License v3.0.
See the [LICENSE](LICENSE) file for details.
