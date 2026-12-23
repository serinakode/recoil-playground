import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import AppWithRedux from './AppWithRedux';
import AppWithContext from './AppWithContext';
import AppWithRecoil from './AppWithRecoil';

test.each([
  ['Redux', AppWithRedux, /what goes up/i, /your age/i],
  ['Context', AppWithContext, /double your money/i, /in front of a mirror/i],
  ['Recoil', AppWithRecoil, /next public holiday/i, /friday before the afl/i],
])('%s app shows the answer after a click', (_, App, question, answer) => {
  render(<App />);
  expect(screen.getByRole('heading')).toHaveTextContent(question);
  fireEvent.click(screen.getByRole('button', { name: /view answer/i }));
  expect(screen.getByRole('heading')).toHaveTextContent(answer);
});
