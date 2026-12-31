import React from 'react';
import { render } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('renders the todo list title and seeded item', () => {
  const { getByText } = render(<App />);

  expect(getByText('ToDo List')).toBeTruthy();
  expect(getByText('Study React.js')).toBeTruthy();
});
