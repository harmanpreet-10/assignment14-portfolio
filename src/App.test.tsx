import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

test('renders portfolio homepage', () => {
  render(<App />);

  expect(screen.getByRole('heading', { name: 'Harmanpreet Kaur' })).toBeInTheDocument();

  expect(
    screen.getByRole('heading', {
      name: 'Full Stack Web Development Student',
    }),
  ).toBeInTheDocument();

  expect(screen.getByRole('button', { name: 'Explore My Work' })).toBeInTheDocument();
});

test('renders portfolio navigation', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Work' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Skills' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Resources' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Developer Setup' })).toBeInTheDocument();
});
