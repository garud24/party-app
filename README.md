# Party App

A small React + TypeScript app for managing a list of people invited to a party.
You can view the current guest list and add new guests (name, age, LinkedIn profile, and an optional note) through a simple form.

## Features

- View a list of invited people with their photo (from LinkedIn URL), name, age, and notes
- Add a new person to the list via a form
- Form fields are cleared automatically after a person is added

## Tech Stack

- [React](https://reactjs.org/) (v19) with functional components and hooks (`useState`)
- [TypeScript](https://www.typescriptlang.org/)
- [Create React App](https://github.com/facebook/create-react-app) (`react-scripts`) for build tooling and dev server
- [Testing Library](https://testing-library.com/) (`@testing-library/react`, `jest-dom`, `user-event`) for component testing

## Project Structure

```
src/
  App.tsx                 # Root component, holds the people state
  components/
    List.tsx              # Renders the list of people
    AddToList.tsx         # Form for adding a new person
```

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project and copy all configuration files and transitive dependencies (webpack, Babel, ESLint, etc) into your project for full control.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).
