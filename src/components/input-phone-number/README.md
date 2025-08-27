# React PhoneNumber Component

The React phonenumber component is an interface for entering and formatting phone numbers. It uses the `react-phone-number-input` library to provide a user-friendly phone number input experience, and to support other regions.

## Prerequisites

Before using this component, make sure you have the following dependencies installed in your project:

- React
- react-phone-number-input
- react-phone-number-input/style.css (for styles)
- react-phone-number-input/locale/pt-BR.json (for localization)

## Installation

You can install the `PhoneNumber` component via npm or yarn:

```bash
npm install react-phone-number-input --save
```

or

```bash
yarn add react-phone-number-input
```

## Props

The dial number component accepts properties from lib React-phone-number-input and the required properties are::

- `value` **_required_** (string): The value of the phone number. You can control the phone number >value by passing it as a property and updating it with the onChange function.

- `onChange` **_required_** (function): The function called when the phone number is changed. It >will receive the new phone number value as an argument.
